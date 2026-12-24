import http.client
import json
from pathlib import Path
import tempfile
import threading
import unittest
import uuid
from app.server import Store, make_server, validate_entry


def sample(**changes):
    return dict(dict(kind='session',sport='skating',date='2026-09-12',title='Synthetic test',notes='',duration_min=None,distance_km=None), **changes)

class RecordsTest(unittest.TestCase):
    def test_persistence_and_idempotency(self):
        with tempfile.TemporaryDirectory() as folder:
            store=Store(folder); key=str(uuid.uuid4())
            first=store.add(sample(),key)
            self.assertEqual(first,store.add(sample(),key))
            self.assertEqual([first],Store(folder).entries())
            self.assertIsNone(first['duration_min'])
            self.assertEqual(first['provenance']['confidence'],'self-reported')
            with self.assertRaises(ValueError):store.add(sample(title='Changed'),key)

    def test_bad_records_and_nonfinite_values(self):
        for data in [None,[],sample(date='2026-02-30'),sample(kind='unknown'),sample(title=''),sample(duration_min=-1),sample(distance_km=float('nan')),sample(duration_min=True)]:
            with self.subTest(data=data),self.assertRaises(ValueError):validate_entry(data)

    def test_plans_do_not_gain_completed_metrics(self):
        data=validate_entry(sample(kind='plan',duration_min=50,distance_km=10))
        self.assertIsNone(data['duration_min']);self.assertIsNone(data['distance_km'])

class HttpTest(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.root=Path(self.temp.name)
        (self.root/'USER-CONTEXT.md').write_text('Synthetic context')
        (self.root/'.env').write_text('PRIVATE_TEST_SENTINEL=never_serve')
        self.server=make_server(self.root,self.root/'db',0)
        self.thread=threading.Thread(target=self.server.serve_forever,daemon=True);self.thread.start()
    def tearDown(self):
        self.server.shutdown();self.server.server_close();self.thread.join();self.temp.cleanup()
    def request(self,path,method='GET',data=None,headers=None):
        conn=http.client.HTTPConnection('127.0.0.1',self.server.server_port)
        conn.request(method,path,json.dumps(data) if data is not None else None,headers or {})
        r=conn.getresponse();body=r.read();conn.close();return r.status,body
    def test_private_files_unavailable_and_cross_origin_blocked(self):
        for path in ['/.env','/USER-CONTEXT.md','/private/db','/../.env']:
            self.assertEqual(self.request(path)[0],404)
        self.assertEqual(self.request('/api/state',headers={'Host':'attacker.test'})[0],403)
        self.assertEqual(self.request('/api/state',headers={'Origin':'https://attacker.test'})[0],403)
        self.assertEqual(self.request('/api/state',headers={'Sec-Fetch-Site':'cross-site'})[0],403)
    def test_save_backup_and_missing_token(self):
        code,raw=self.request('/api/state');self.assertEqual(code,200);state=json.loads(raw)
        self.assertEqual(state['documents']['context'],'Synthetic context')
        self.assertEqual(state['connections'],[])
        payload={'record':sample(),'request_id':str(uuid.uuid4())}
        self.assertEqual(self.request('/api/records','POST',payload,{'Content-Type':'application/json'})[0],403)
        headers={'Content-Type':'application/json','X-Athlete-Token':state['token']}
        self.assertEqual(self.request('/api/records','POST',payload,headers)[0],201)
        self.assertEqual(self.request('/api/records','POST',payload,headers)[0],201)
        backup=json.loads(self.request('/api/backup')[1]);self.assertEqual(len(backup['records']),1)
        self.assertNotIn('token',backup)
        self.assertEqual(self.request('/api/records','POST',[],headers)[0],400)

if __name__=='__main__':unittest.main()

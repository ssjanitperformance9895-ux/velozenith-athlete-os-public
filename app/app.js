'use strict';
const $=id=>document.getElementById(id);
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={session:'Completed session',plan:'Plan',recovery:'Recovery observation',study:'Study',review:'Review',race:'Race note',context:'Context correction'};
const views = {
  overview: ['Overview', 'Training journal', 'Your week in skating, running, cycling and study.', 'i-home'],
  sources: ['Sources', 'Source library', 'Prepare exports from your devices and training apps.', 'i-data'],
  records: ['Records', 'Training records', 'Browse sessions, plans and observations.', 'i-calendar'],
  context: ['About me', 'About me', 'Review your goals, history and corrections.', 'i-user'],
  coach: ['Coach', 'Coaching workspace', 'Plan and review your training with Codex.', 'i-chart'],
  settings: ['Settings', 'Settings', 'Appearance and local backups.', 'i-laptop'],
  help: ['How it works', 'How it works', 'A guide to your athlete workspace.', 'i-layers']
};
const sources=[['polar','Polar Beat / Flow','Exercise heart rate · H10 when recorded'],['apple','Apple Fitness / Health','Workout and health exports'],['samsung','Samsung Health','Historical workouts and health'],['google_fit','Google Fit','Historical activities'],['google_health','Google Health / Fitbit','Export identity and coverage to verify'],['strava','Strava','Secondary activity history · read-only']];
let state=null,requestID=null,focusBeforeDialog=null,statusTimer=null;
const media=window.matchMedia('(prefers-color-scheme: dark)');
let theme='system';try{theme=localStorage.getItem('velozenith-theme')||'system';}catch{}
if(!['light','dark','system'].includes(theme))theme='system';
function applyTheme(){document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme;document.querySelectorAll('button[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===theme)));}
applyTheme();media.addEventListener('change',applyTheme);
document.querySelectorAll('button[data-theme]').forEach(b=>b.addEventListener('click',()=>{theme=b.dataset.theme;applyTheme();try{localStorage.setItem('velozenith-theme',theme);}catch{notify('Appearance changed. Browser storage is unavailable; it may reset on reload.');}}));
function notify(message){clearTimeout(statusTimer);$('status').textContent=message;statusTimer=setTimeout(()=>$('status').textContent='',6500);}
function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"></use></svg>`;
}
function navLink(view) {
  const [label, , , symbol] = views[view];
  return `<a class="nav-link" href="#${view}" data-view="${view}"><span class="nav-icon">${icon(symbol)}</span><span>${label}</span></a>`;
}
const mobileViews = ['overview', 'records', 'sources'];
$('main-nav').innerHTML = Object.keys(views).map(navLink).join('');
$('bottom-nav').innerHTML = mobileViews.map(navLink).join('') +
  `<button class="nav-link" id="open-more" aria-haspopup="dialog"><span class="nav-icon">${icon('i-grid')}</span>More</button>`;
$('more-nav').innerHTML = Object.keys(views).filter(view => !mobileViews.includes(view)).map(navLink).join('');
$('open-more').addEventListener('click', () => openDialog('more-dialog'));
$('close-more').addEventListener('click', () => $('more-dialog').close());
$('more-nav').addEventListener('click', event => {
  if (event.target.closest('a')) $('more-dialog').close();
});
function navigate() {
  const key = location.hash.slice(1);
  if (key === 'main' && document.body.dataset.view) return;
  const view = Object.hasOwn(views, key) ? key : 'overview';
  document.body.dataset.view = view;
  document.querySelectorAll('.page').forEach(page => page.hidden = page.id !== view);
  document.querySelectorAll('.nav-link[data-view]').forEach(link => {
    if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('open-more').classList.toggle('active', !mobileViews.includes(view));
  $('current-view').textContent = views[view][0];
  $('page-heading').textContent = views[view][1];
  $('page-subtitle').textContent = views[view][2];
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
navigate();
function localDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
let selectedDay = new Date();
let recordsByDay = new Map();
const dateFormat = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const dayFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

function shiftDay(date, offset) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, 12);
}

function quantity(count, singular, plural = singular + 's') {
  return count + ' ' + (count === 1 ? singular : plural);
}

function dayRecordHTML(record) {
  const sportIcons = { skating: 'i-skate', running: 'i-shoe', cycling: 'i-bike' };
  const symbol = record.kind === 'session' ? sportIcons[record.sport] || 'i-check' : 'i-calendar';
  return `<details class="day-entry"><summary>
    <span class="entry-icon">${icon(symbol)}</span>
    <span class="day-entry-copy"><strong>${escapeHTML(record.title)}</strong>
      <small>${labels[record.kind]} · ${escapeHTML(record.sport)}</small></span>
    <span class="disclosure" aria-hidden="true">⌄</span></summary>
    <div class="entry-detail">${recordBodyHTML(record)}</div></details>`;
}

function renderDay() {
  const selected = localDate(selectedDay);
  for (const button of $('week-days').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.date === selected));
  }
  $('day-title').textContent = dayFormat.format(selectedDay);
  $('add-to-day').setAttribute('aria-label', 'Add a record for ' + dateFormat.format(selectedDay));
  $('add-to-day').disabled = !state;
  if (!state) return;
  const entries = recordsByDay.get(selected) || [];
  $('day-records').innerHTML = entries.length
    ? entries.map(dayRecordHTML).join('')
    : '<p class="day-empty">No records saved for this day.</p>';
}

function renderWeek() {
  const today = new Date();
  const monday = shiftDay(selectedDay, -((selectedDay.getDay() + 6) % 7));
  const days = Array.from({length: 7}, (_, index) => shiftDay(monday, index));
  $('today').textContent = today.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  $('today').dateTime = localDate(today);
  $('week-range').textContent = dateFormat.formatRange(days[0], days[6]);
  const totals = { sessions: 0, other: 0 };
  const cells = days.map(date => {
    const key = localDate(date);
    const entries = recordsByDay.get(key) || [];
    const sessions = entries.filter(record => record.kind === 'session').length;
    totals.sessions += sessions;
    totals.other += entries.length - sessions;
    const cell = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.date = key;
    button.setAttribute('aria-controls', 'day-records');
    button.setAttribute('aria-label', dateFormat.format(date) + (state ? ', ' + quantity(entries.length, 'saved record') : ''));
    if (key === localDate(today)) button.setAttribute('aria-current', 'date');
    button.innerHTML = `<small>${date.toLocaleDateString(undefined, { weekday: 'short' })}</small><b>${date.getDate()}</b>
      <span class="record-mark${entries.length ? ' has-records' : ''}" aria-hidden="true"></span>`;
    cell.append(button);
    return cell;
  });
  $('week-days').replaceChildren(...cells);
  if (state) {
    const other = quantity(totals.other, 'note or plan', 'notes & plans');
    $('week-summary').textContent = totals.sessions || totals.other
      ? quantity(totals.sessions, 'completed session') + ' · ' + other
      : 'No records saved this week.';
  }
  renderDay();
}

$('week-days').addEventListener('click', event => {
  const button = event.target.closest('button[data-date]');
  if (button) {
    selectedDay = new Date(button.dataset.date + 'T12:00:00');
    renderDay();
  }
});
$('prev-week').addEventListener('click', () => { selectedDay = shiftDay(selectedDay, -7); renderWeek(); });
$('next-week').addEventListener('click', () => { selectedDay = shiftDay(selectedDay, 7); renderWeek(); });
$('return-today').addEventListener('click', () => { selectedDay = new Date(); renderWeek(); });
$('add-to-day').addEventListener('click', () => addRecord('session', localDate(selectedDay)));
renderWeek();
function sourceRow(s){return `<button class="source-row" data-source="${s[0]}" aria-label="Prepare ${escapeHTML(s[1])} import"><span class="source-copy"><strong>${escapeHTML(s[1])}</strong><small>${escapeHTML(s[2])}</small></span><span class="status">Not connected <span aria-hidden="true">↗</span></span></button>`;}
$('overview-sources').innerHTML=sources.slice(0, 3).map(sourceRow).join('');$('source-library').innerHTML=sources.map(sourceRow).join('');
function openDialog(id){focusBeforeDialog=document.activeElement;$(id).showModal();}
for(const id of ['record-dialog','request-dialog','more-dialog'])$(id).addEventListener('close',()=>focusBeforeDialog?.focus());
function openRequest(title,description,text){$('request-title').textContent=title;$('request-description').textContent=description;$('request-text').value=text;$('copy-feedback').textContent='';openDialog('request-dialog');}
document.querySelectorAll('[data-source]').forEach(b=>b.addEventListener('click',()=>{const s=sources.find(s=>s[0]===b.dataset.source);openRequest(s[1], 'Nothing is connected by this action. When you have data, copy this request into Codex.',`$import-training-data\nHelp me bring ${s[1]} into my personal Athlete OS. Inventory the actual attached exports first. Keep originals immutable; preview source mapping, dates, units and duplicates for approval before importing. APIs and exports may be supplied later. Never ask for credentials in chat. Use docs/DATA_SOURCE_POLICY.md and update the source registry only after verified imports.`);}));
$('close-request').addEventListener('click',()=>$('request-dialog').close());
$('copy-request').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('request-text').value);$('copy-feedback').textContent='Copied. Paste it into this Codex task.';}catch{$('request-text').focus();$('request-text').select();$('copy-feedback').textContent='Select and copy the request above.';}});
const workflows=[['Weekly plan','plan-my-week','Draft a week around my confirmed fixed sessions and school commitments.'],['Weekly review','weekly-review','Review my saved completed sessions and notes. Do not mistake plans for completed training.'],['Recovery check','recovery-check','Review my actual observations. Do not infer wearable readiness from missing data.'],['Race & fueling','fuel-and-pace','Start from the specific race demands and my known context. Unknowns stay TODO.'],['Daily brief','daily-brief','Draft a short local brief; do not send an email or create an automation.']];
$('coach-actions').innerHTML=workflows.map((w,i)=>`<button class="source-row" data-workflow="${i}"><span class="source-copy"><strong>${w[0]}</strong><small>${w[2]}</small></span><span aria-hidden="true">↗</span></button>`).join('');
document.querySelectorAll('[data-workflow]').forEach(b=>b.addEventListener('click',()=>{const w=workflows[Number(b.dataset.workflow)];openRequest(w[0],'This prepares a request for Codex. No AI output or external action has run.',`$${w[1]}\nRead USER-CONTEXT.md, docs/PROJECT_STATE.md, and records in private/app/athlete.sqlite3 using read-only access. ${w[2]} Reuse confirmed answers; ask one material question at a time only when necessary. Keep current age, symptoms, fixed sessions and schedule requirements before prescribing. Present drafts for review and preserve the profile approval requirement.`);}));
function recordBodyHTML(record) {
  const metrics = record.kind === 'session' ? [
    record.duration_min == null ? 'Duration unknown' : escapeHTML(record.duration_min) + ' min',
    record.distance_km == null ? 'Distance unknown' : escapeHTML(record.distance_km) + ' km'
  ] : [];
  return (record.notes ? `<p>${escapeHTML(record.notes)}</p>` : '') +
    `<div class="meta">${['Manual · self-reported', ...metrics].join(' · ')}</div>`;
}

function recordHTML(record) {
  return `<article class="record"><div class="meta">${escapeHTML(record.date)} · ${labels[record.kind]} · ${escapeHTML(record.sport)}</div>
    <h3>${escapeHTML(record.title)}</h3>${recordBodyHTML(record)}</article>`;
}

function emptyHTML(title, detail) {
  return `<div class="empty">${icon('i-calendar')}<h3>${title}</h3><p>${detail}</p></div>`;
}

function renderRecordList() {
  if (!state) return;
  const kind = $('kind-filter').value;
  const sport = $('sport-filter').value;
  const search = $('record-search').value.trim().toLowerCase();
  const matching = state.records.filter(record => {
    const matchesKind = kind === 'all' || kind === record.kind || (kind === 'notes' && record.kind !== 'session');
    const matchesSport = sport === 'all' || sport === record.sport;
    return matchesKind && matchesSport && `${record.title} ${record.notes}`.toLowerCase().includes(search);
  });
  const filtered = kind !== 'all' || sport !== 'all' || search !== '';
  $('clear-filters').hidden = !filtered;
  $('record-count').textContent = filtered
    ? `${matching.length} of ${quantity(state.records.length, 'record')}`
    : quantity(matching.length, 'saved record');
  $('record-list').innerHTML = matching.length ? matching.map(recordHTML).join('') :
    (filtered ? emptyHTML('No matching records', 'Try a different search or clear your filters.')
      : emptyHTML('No records saved yet', 'Use Add a record to start your journal.'));
}

function renderRecords() {
  recordsByDay = new Map();
  for (const record of state.records) {
    if (!recordsByDay.has(record.date)) recordsByDay.set(record.date, []);
    recordsByDay.get(record.date).push(record);
  }
  renderWeek();
  renderRecordList();
  $('recent-records').innerHTML = state.records.length
    ? state.records.slice(0, 3).map(recordHTML).join('')
    : emptyHTML('No recent records', 'Your saved sessions, plans and notes will appear here.');
  const completed = state.records.filter(record => record.kind === 'session').length;
  $('session-count').textContent = completed;
  $('note-count').textContent = state.records.length - completed;
  const corrections = state.records.filter(record => record.kind === 'context');
  $('context-corrections').innerHTML = '<h2>Your additions &amp; corrections</h2>' +
    (corrections.length ? corrections.map(recordHTML).join('') : '<p>No corrections saved yet.</p>');
}
function setRecordFilters(kind = 'all') {
  $('kind-filter').value = kind;
  $('sport-filter').value = 'all';
  $('record-search').value = '';
  renderRecordList();
}
$('clear-filters').addEventListener('click', () => {
  setRecordFilters();
  $('record-search').focus();
});
document.querySelectorAll('[data-kind-filter], .section-head a[href="#records"]').forEach(link => {
  link.addEventListener('click', () => setRecordFilters(link.dataset.kindFilter));
});
function renderContext(){if(!state)return;const value=state.documents[$('context-document').value]||'TODO — No file exists yet. The athlete profile must be shown as a draft and approved before it is written.';const q=$('context-search').value.trim().toLowerCase();const filtered=q?(value.split('\n\n').filter(p=>p.toLowerCase().includes(q)).join('\n\n')||'No matching passages.'):value;
$('context-text').innerHTML=filtered.split('\n\n').map(block=>{if(block.startsWith('## '))return '<h2>'+escapeHTML(block.slice(3))+'</h2>';if(block.startsWith('# '))return '<h3>'+escapeHTML(block.slice(2))+'</h3>';if(block.startsWith('- '))return '<ul>'+block.split('\n').map(line=>'<li>'+escapeHTML(line.replace(/^- /,''))+'</li>').join('')+'</ul>';return '<p>'+escapeHTML(block).replace(/\n/g,'<br>')+'</p>';}).join('');}
for(const id of ['kind-filter','sport-filter','record-search'])$(id).addEventListener('input',renderRecordList);
for(const id of ['context-document','context-search'])$(id).addEventListener('input',renderContext);
async function loadState(){const response=await fetch('/api/state');if(!response.ok)throw new Error('Could not read local records.');state=await response.json();renderRecords();renderContext();}
function updateMetrics(){document.querySelectorAll('.metric').forEach(l=>{l.hidden=$('entry-kind').value!=='session';l.querySelector('input').disabled=l.hidden;});}
let addingToDay = false;
function addRecord(kind = 'session', date) {
  addingToDay = date !== undefined;
  $('record-form').reset();
  $('entry-kind').value = kind;
  $('entry-date').value = date ?? localDate(new Date());
  if (kind === 'context') $('record-form').elements.sport.value = 'other';
  $('form-error').textContent = '';
  requestID = crypto.randomUUID();
  $('save-record').disabled = false;
  updateMetrics();
  openDialog('record-dialog');
}
$('entry-kind').addEventListener('change',updateMetrics);$('add-entry').addEventListener('click',()=>addRecord());$('correct-context').addEventListener('click',()=>addRecord('context'));
for(const id of ['close-record','cancel-record'])$(id).addEventListener('click',()=>$('record-dialog').close());
$('record-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (!state) {
    $('form-error').textContent = 'The local server is unavailable. Reload before saving.';
    return;
  }
  if ($('save-record').disabled) return;
  const submissionId = requestID;
  const fromDayLog = addingToDay;
  const record = Object.fromEntries(new FormData(event.currentTarget));
  for (const key of ['duration_min', 'distance_km']) {
    record[key] = record[key] ? Number(record[key]) : null;
  }
  $('save-record').disabled = true;
  $('form-error').textContent = '';
  try {
    const response = await fetch('/api/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Athlete-Token': state.token },
      body: JSON.stringify({record, request_id: submissionId})
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not save.');
    state.records = state.records.filter(entry => entry.id !== result.id);
    state.records.push(result);
    state.records.sort((a, b) => b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at));
    const stillOpen = submissionId === requestID && $('record-dialog').open;
    if (stillOpen && fromDayLog) selectedDay = new Date(result.date + 'T12:00:00');
    if (stillOpen && !fromDayLog) setRecordFilters();
    renderRecords();
    if (stillOpen) {
      $('record-dialog').close();
      if (!fromDayLog) location.hash = 'records';
    }
    notify('Saved on this Mac.');
  } catch (error) {
    if (submissionId === requestID && $('record-dialog').open) {
      $('form-error').textContent = error.message + ' Your input has been kept.';
    } else {
      notify('Could not confirm that the record was saved. Check Records before trying again.');
    }
  } finally {
    if (submissionId === requestID) $('save-record').disabled = false;
  }
});
$('backup').addEventListener('click',async()=>{try{const response=await fetch('/api/backup');if(!response.ok)throw new Error('Backup failed.');const blob=new Blob([JSON.stringify(await response.json(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`velozenith-records-${new Date().toISOString().slice(0,10)}.json`;link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);notify('Records backup prepared for download. Keep it private.');}catch(e){notify(e.message);}});
loadState().catch(error => {
  const unavailable = emptyHTML('Local records unavailable', 'Restart the local app and reload this page.');
  $('recent-records').innerHTML = unavailable;
  $('record-list').innerHTML = unavailable;
  $('day-records').textContent = 'Local records unavailable.';
  $('context-text').textContent = 'Start the app with Start.command, then reload this page.';
  $('week-summary').textContent = 'Local records unavailable. Reload to try again.';
  notify(error.message);
});

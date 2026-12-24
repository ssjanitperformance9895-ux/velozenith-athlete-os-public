# Data source policy

## Selection rule

Choose the source that is closest to the measurement and appropriate for the metric—not the app with the nicest dashboard.

| Metric | Preferred source | Fallback | Important caveat |
|---|---|---|---|
| Exercise HR | Polar H10 recording | Watch optical HR | Confirm the H10 was paired and recorded; do not infer from device ownership |
| Exercise RR/HRV capture | Polar H10 with a compatible protocol/app | None | Keep protocol, posture, sampling, and artifact processing consistent |
| Passive/night HR | Consistent Fitbit/wearable source | Same device's trend | Do not splice different ecosystems into one baseline |
| Sleep | Consistent overnight wearable + subjective sleep | Manual diary | Consumer sleep stages are estimates; trend duration/continuity cautiously |
| GPS route/distance/speed | Recording watch/GPS or timing system | Strava summary | Indoor tracks, tight corners, and drafting can reduce GPS usefulness |
| Lap/sprint time | Official timing/photocell/manual lap device | GPS split | Record timing method and course length |
| Cycling power/cadence/speed | Direct paired sensor | Watch estimate/GPS | Preserve sensor ID and calibration notes |
| Strength work | Manual exercise/set/load log | Watch reps | Technique quality and supervision matter more than auto-detected reps |
| Session difficulty | Athlete RPE and notes | None | Subjective data is not inferior; it measures a different construct |
| Race result | Official result | User record | Keep event edition, category, and conditions |

## Conflict handling

1. Keep both values and their sources.
2. Check clocks, pauses, auto-lap behavior, privacy cropping, and unit conversion.
3. Choose a canonical value only with an explicit reason.
4. Mark unresolved conflicts instead of averaging them.

## Source-specific strategy

- **Polar:** strong direct route for H10-recorded training; AccessLink is available, but file upload is simpler for the first import.
- **Strava:** useful read-only secondary activity index; it can omit private activities unless broader read scope is granted, and summaries may be downstream copies.
- **Fitbit/Google Health:** planned passive/recovery path. Keep its baseline separate from exercise HR.
- **Google Fit:** historical export only for new architecture because its APIs are being retired; prefer Health Connect/Google Health going forward.
- **Apple Health:** use the all-health XML export as historical evidence; preserve device/source metadata.
- **Samsung Health:** use official export/SDK/Health Connect routes when possible.
- **Garmin:** prioritize manual FIT/bulk export for personal portability unless official developer access is obtained.
- **COROS:** use official FIT/TCX/GPX export initially; partner API access may not be self-service for every project.

## Device-review evidence

YouTube laboratory-style tests and owner reports can help choose devices, but they do not establish the accuracy of this user's unit, fit, activity, firmware, or skin/contact conditions. Validate new devices against Polar H10/timing over several representative sessions before assigning source priority.

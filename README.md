# BloodLink

Match blood requests with compatible donors.

## Problem
Families search social media for donors during emergencies.

## What makes it smart
Applies ABO/Rh red-cell compatibility and city match. A demo, not for clinical use.

## Run
```
npm start
```
Open http://localhost:3000. No dependencies to install (Node 20+).

```
npm test
```

## Structure
- `src/server` – HTTP API, validation, JSON storage
- `src/shared` – domain logic (the part worth showing judges)
- `src/client` – single-page UI

## API
| Method | Path | Does |
| --- | --- | --- |
| GET | /api/meta | field definitions |
| GET | /api/items | list with scores |
| POST | /api/items | create |
| PUT | /api/items/:id | update |
| DELETE | /api/items/:id | remove |
| GET | /api/insights | summary |

## Demo limits
No login or access control, so run it locally. Sample data is made up.

## Ideas to build next
- Donor consent and privacy controls
- Hospital verification
- Alerts to nearby donors

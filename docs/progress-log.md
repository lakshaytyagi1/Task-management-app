# Development Log

A running log of what I worked on, decisions I made, and problems I hit while
building TaskFlow.

---

## Day 1 — Planning & scoping

Spent the first session deciding *what* to build rather than jumping into code.
Looked at the example app ideas and went with a task manager because it has a
clear data model (users + tasks) and obvious real-world value, without ballooning
into something I couldn't finish cleanly.

Decisions made:
- **Stack:** MERN. I wanted a single language (JS) across the whole app and
  MongoDB's document model fits a flat "task" object nicely.
- **Scope:** Lock the MVP to auth + task CRUD + a usable dashboard. Everything
  else (tags, sharing, reminders) goes in a "future work" list so I don't get
  distracted.
- Wrote `docs/planning.md` and committed it first so the plan is on record before
  any code exists.

Open question I parked: do I split client/server into separate folders or use a
single framework? Went with a clear `client/` + `server/` split — easier to reason
about and easier to deploy the two halves independently.

---

## Day 2 — Backend foundation

Set up the Express app, folder structure (config / models / middleware /
controllers / routes), and a `/api/health` route so I'd have something to ping.

Added Mongoose and wrote the `connectDB` helper. Decided early to fail fast: if
`MONGODB_URI` is missing or the connection fails, the process exits with a clear
message instead of limping along.

Modeled `User` and `Task`. The one thing I went back and forth on was whether to
embed tasks inside the user document or keep a separate `tasks` collection with a
`user` reference. Went with the reference approach — tasks are queried and filtered
independently, so a separate collection with an index on `user` is the right call.

---

## Day 3 — Authentication

Implemented register/login with bcrypt hashing and JWTs.

Problems hit:
- Forgot `select: false` on the password field at first, which meant the hash was
  coming back in API responses. Added it to the schema and then had to remember to
  `.select('+password')` in the login query.
- Password was being hashed twice during testing — turned out I had hashing logic
  in both the controller and a `pre('save')` hook. Removed it from the controller
  and kept the hook as the single source of truth.

Wrote the `protect` middleware to verify the bearer token and attach the user to
the request. Verified manually with curl before moving on.

---

## Day 4 — Task API

Built full CRUD for tasks. Every query is scoped with `user: req.user._id` so one
user can never read or modify another's tasks — checked this explicitly because
it's the kind of thing that's easy to get wrong.

Added query-param filtering on the list endpoint (`status`, `priority`, `search`).
Used a case-insensitive regex for search. Made `updateTask` strip `undefined` keys
so a partial update (e.g. only changing status) doesn't blank out other fields.

---

## Day 5 — Frontend foundation + auth UI

Scaffolded the Vite + React app and wired up Tailwind. Built the Axios client with
request/response interceptors — the request interceptor attaches the token, the
response interceptor clears it on a 401 so a stale token doesn't get stuck.

Built `AuthContext` to hold the current user, and a `ProtectedRoute` wrapper.
On first load it calls `/auth/me` to restore the session from a saved token.

Built the login and register pages. Kept them deliberately plain and consistent.

---

## Day 6 — Dashboard

The biggest UI day. Built:
- `StatsBar` — total / in progress / completed / overdue counts derived from the
  task list on the client.
- `Filters` — search box + status/priority selects.
- `TaskCard` — title, description, priority badge, status pill, due date. Clicking
  the status pill advances the task to the next state, which feels faster than
  opening the editor for a one-field change.
- `TaskFormModal` — shared create/edit form.

Problem: typing in the search box was firing a request on every keystroke. Added a
250ms debounce in the effect so it only queries after the user pauses.

---

## Day 7 — Verification, docs, polish

Wrote a throwaway smoke test that spins up an in-memory MongoDB and exercises the
whole API (register → login → reject-without-token → create → list → update →
filter → delete). All green. Deleted the test script afterwards since it was just
for my own confidence; the in-memory dependency was installed with `--no-save` so
it never touched the project manifests.

Confirmed the client builds for production with no errors. Wrote the README and
finished the docs.

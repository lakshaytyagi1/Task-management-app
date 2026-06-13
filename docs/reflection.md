# Reflection

## What worked well

- **Planning before coding.** Writing `planning.md` first and committing it kept me
  honest about scope. Whenever I was tempted to add something, I checked it against
  the plan and usually pushed it to "future work."
- **Clear client/server split.** Keeping the API and the UI in separate folders with
  their own dependencies made each half simple to reason about and will make
  deployment straightforward (static host for the client, Node host for the API).
- **A single source of truth for auth.** Hashing in the model hook and authorizing in
  one middleware meant I wasn't repeating security-critical logic in multiple places.
- **The status-pill interaction.** Advancing a task by clicking its status is a small
  thing but it makes the app feel quick to use.

## What did not work well

- I lost time to a couple of self-inflicted bugs early on — double-hashing passwords
  and an update handler that wiped fields. Both came from accepting generated code a
  little too quickly before reading it properly.
- My first pass at the dashboard re-fetched on every keystroke. Worked fine locally
  but would hammer a real server; the debounce should have been there from the start.
- I didn't write automated tests as I went. I did a thorough manual/smoke pass at the
  end, but a small test suite alongside the API would have caught the authorization
  bug sooner.

## How AI influenced development

AI changed the *shape* of the work more than the outcome. It compressed the boring
parts — boilerplate, schemas, repetitive markup — so I could spend my attention on
design and on the parts that actually matter (the data model and the
auth/ownership boundary). But it also introduced the single most serious bug in the
project (an unscoped task update), which was a good reminder that AI output needs the
same scrutiny as a teammate's pull request — maybe more, because it's so fluent that
it's easy to trust. Net, it made me faster, but it didn't make the judgment calls.

## What I'd improve with more time

- **Tests.** A Jest + Supertest suite for the API, especially around authorization.
- **Pagination & sorting** on the task list for users with lots of tasks.
- **Optimistic UI updates** so status changes feel instant instead of waiting on the
  round-trip.
- **Tags/projects** to group tasks, and a calendar view for due dates.
- **Refresh tokens** instead of a single long-lived JWT in localStorage, plus proper
  CSRF/XSS hardening for a production deployment.
- **CI** to run lint + tests on every push.

## Key learnings

- Scope discipline is most of the battle on a small project. The plan saved me.
- With AI, *reading* the code is the job. The fluent-but-wrong authorization code was
  the clearest lesson of the project.
- Small UX touches (debounced search, one-click status advance, overdue highlighting)
  do a lot of work for very little code.

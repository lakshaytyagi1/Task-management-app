# AI Usage Journal

This project was built with AI assistance, which is the point of the exercise. This
document is an honest account of *how* I used it: what I asked for, what I took as-is,
what I rewrote, and where I had to step in myself.

## Tools used

- **AI coding assistant in my editor** — used as a pair-programmer for scaffolding,
  boilerplate, and quick "how do I X in Mongoose/Express" questions.
- **Plain chat prompting** — used for planning and for reasoning through a couple of
  design decisions.

## How I worked with it

My approach was to drive the architecture myself and use AI to move faster on the
parts that are well-trodden (auth boilerplate, CRUD handlers, Tailwind markup). I
reviewed everything before keeping it, and I rewrote or corrected plenty of it.

## Representative prompts

A sample of the prompts I actually used, roughly in order:

1. *"Help me scope a task manager MVP. I want auth + task CRUD + a dashboard, MERN
   stack. What's the minimum set of features that still feels like a real product?"*
   — Used the output to shape `planning.md`. I trimmed its suggestions (it wanted
   tags, comments, and team sharing in the MVP; I pushed those to future work).

2. *"Give me a Mongoose User schema with email + hashed password. Hash in a pre-save
   hook, and make sure the password isn't returned by default."*
   — Good starting point. I kept the `pre('save')` hook and `select: false`.

3. *"Write Express auth controllers for register and login that return a JWT."*
   — Took the structure but changed the error handling to throw and let a central
   error middleware format responses, instead of duplicating `res.status().json()`
   everywhere.

4. *"How do I write an Express middleware that verifies a Bearer JWT and loads the
   user?"* — Used mostly as-is.

5. *"Generate task CRUD controllers scoped to the logged-in user, with optional
   status/priority/search query filters."* — Useful, but I had to fix a bug (below).

6. *"Build a React task card with a priority badge and a status pill, Tailwind."*
   — Iterated on this 3–4 times to get the spacing and the overdue styling right.

## Where AI clearly helped

- **Boilerplate velocity.** The Express setup, Mongoose schemas, and the repetitive
  Tailwind class strings would have been tedious by hand. This is where it saved the
  most time.
- **Recall.** Small syntax things — `findOneAndUpdate` options, the Axios
  interceptor signature, the `runValidators` flag — were faster to ask than to look
  up.
- **First drafts of the docs structure**, which I then rewrote in my own words.

## Where I had to intervene manually

- **A real security bug in generated code.** The first task `updateTask` it produced
  did `Task.findByIdAndUpdate(req.params.id, ...)` *without* scoping to the user.
  That means any logged-in user could edit anyone's task by guessing an id. I changed
  every task query to `findOne({ _id, user: req.user._id })`. This is the kind of
  thing AI gets subtly wrong and you have to catch by reading carefully.

- **Double-hashing.** Early on the suggested login flow hashed the password in the
  controller *and* I had the pre-save hook, so registration produced an unusable
  hash. I removed the controller-side hashing.

- **Partial updates wiping fields.** The generated update handler passed the whole
  request body through, so a status-only change blanked the title/description. I
  added the `undefined`-key stripping.

- **Search firing on every keystroke.** The generated dashboard re-fetched on each
  character. I added a debounce.

- **Tone of the docs.** Generated docs read like marketing copy. I rewrote them to
  sound like notes I'd actually leave for myself.

## Challenges encountered

- AI is confidently wrong about authorization. It produces code that *works* in the
  happy path but skips the "can this user actually do this?" check. I learned to
  treat every generated data-access line as guilty until I'd verified the ownership
  scope.
- Keeping it from over-building. Left unchecked it kept suggesting more features. I
  had to repeatedly steer back to the MVP.
- Version drift in suggestions (e.g. mixing Tailwind v3 and v4 config styles). I
  pinned versions and stuck to one.

## Takeaway

AI was genuinely useful as an accelerator, but the engineering judgment — data
modeling, the auth/ownership boundary, deciding what *not* to build — was mine, and
the most important bug it introduced was one I only caught by reading the code line
by line.

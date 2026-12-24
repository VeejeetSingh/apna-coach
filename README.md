# Apna coach

A free study planner for students. It asks for your class and exam dates, then gives you a plan for every day, with notes, quizzes and spaced revision. No login, no server: everything a student enters stays in their own browser.

Plain HTML, CSS and JavaScript with no build step. Any static host works.

## Files

- `index.html`: the whole app
- `packs/list.json`: the classes shown on the first screen
- `packs/<id>.txt`: topics, notes and questions of one class
- `sw.js`: opens the site without internet
- `manifest.webmanifest`, `icon-*.png`, `share.png`: Home Screen icon and link preview

## Adding a class

1. Add an entry to `packs/list.json`: `id`, `l` (one or two letters for the badge), `n` (name), `d` (one line), `about` (where the syllabus and dates come from).
2. Create `packs/<id>.txt`:

```
EXAM: Board exam 2027 | Mathematics | 2027-02-17

SUBJECT: Mathematics | ma
UNIT: 1. Real numbers | 1
TOPIC: Fundamental Theorem of Arithmetic | 60 | 1
NOTES:
## Heading
- a point, with **bold** words
Q: the question
+ the right option
- a wrong option
- a wrong option
- a wrong option
WHY: why it is right
```

The last part of each `SUBJECT`, `UNIT` and `TOPIC` line is its short id, and the number before it on a `TOPIC` line is the minutes a first study needs. Students' progress is saved against these ids, so never change or reuse one that is already online. Give each topic at least 5 questions; 8 is better.

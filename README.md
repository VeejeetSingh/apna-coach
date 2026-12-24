# Apna coach

A free study planner for students. It asks for your class, subjects, syllabus and exam dates, then gives you a plan for every day with spaced revision. No login, no server: everything a student enters stays in their own browser.

Plain HTML, CSS and JavaScript with no build step. Any static host works.

## Where the topics come from

No class or syllabus is built in. The student brings their own, in one of three ways:

- typing or pasting the chapters and topics
- copying a request into any AI app they already use, with a photo or PDF of the syllabus, and pasting the answer back
- opening a link or file from a classmate who has already set it up

Notes and quiz questions for a topic come the same way: from an AI app's answer or from a classmate's file. The student checks a list before it is saved.

## Files

- `index.html`: the whole app
- `sw.js`: opens the site without internet
- `manifest.webmanifest`, `icon-*.png`, `share.png`: Home Screen icon and link preview

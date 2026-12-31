# Apna coach

A free study planner for college students. It takes your syllabus and exam dates, then gives you a plan for every day with spaced revision. Notes and quizzes come at one tap. No login: your plan, progress and marks stay in your own browser.

Plain HTML, CSS and JavaScript with no build step. Any static host works.

## Where the topics come from

The student picks one of the ready syllabi, or brings their own. A ready syllabus comes from the AI server and says where its topics are from. There are a few so far, and its notes are made a little every night. The student's own comes in one of three ways:

- uploading a PDF, a Word file, photos or screenshots of the syllabus, which AI turns into a topic list
- typing or pasting the units and topics
- opening a link or file from a classmate who has already set it up

The student checks a list before it is saved.

## AI

Notes and quizzes are written by the website's own AI server. The first student who opens a topic waits about a minute, and everyone after that gets the same notes at once. A second model solves every quiz without seeing the answers and checks the notes line by line. Questions where the two disagree are dropped.

PDF and Word files are opened in the student's own browser, so the file itself is never uploaded, only its text or, for a scan, pictures of up to six pages. The server gets a topic with its subject and course, or that text with the college's name, and a random number that counts the daily limit. It never gets the student's name, marks or progress. It is not part of this repository. When `API` in `index.html` is empty, the website falls back to copying a request into any AI app and pasting the answer.

## Videos

The student picks one or more languages once. A topic then has a link for each language, which the server turns into a real YouTube video. The link holds the topic, subject, unit and course, and nothing about the student.

## Files

- `index.html`: the whole app
- `pdf/`: [pdf.js](https://github.com/mozilla/pdf.js) 6.5.438 by Mozilla (Apache License 2.0, see `pdf/LICENSE`), loaded only when a student picks a PDF. Files taken unchanged from `legacy/build/` and `wasm/` of the npm package `pdfjs-dist`
- `sw.js`: opens the site without internet
- `manifest.webmanifest`, `icon-*.png`, `share.png`: Home Screen icon and link preview

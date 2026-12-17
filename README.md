# Gyani Mini

A mobile-first, installable PWA starter for medical learning.

## Included
- Anatomy, Physiology and Cardiac Technology syllabus navigation
- Introductory lesson content for selected foundational topics; generic starter notes for remaining topics
- One-question knowledge checks per topic
- Local progress and profile saved in the current browser
- Optional Gemini chat through a Netlify serverless function
- PWA manifest and service worker

## Deploy to Netlify
1. Extract this ZIP.
2. Open https://app.netlify.com/drop and drag the extracted `gyani-mini` folder into the drop area (or connect a Git repository for ongoing updates).
3. Netlify will provide a public HTTPS URL.
4. To enable Gemini chat, open Site configuration / Environment variables and add `GEMINI_API_KEY` with your Google AI Studio API key, then redeploy.
5. Open the URL on Android Chrome and choose Install app / Add to Home Screen.

## Important
- Do not put your Gemini API key in `app.js` or any public frontend file.
- This starter does not yet include student accounts, cloud progress sync, Google Drive integration, two-way live voice, admin syllabus upload/review, or a complete detailed lesson for every syllabus topic.
- Progress is stored in local browser storage on one device. Clearing browser data may erase it.
- The supplied syllabus indicates Cardiac Technology Unit VI is missing. It is intentionally marked pending; no content is invented.
- Medical content is for education and must be checked against prescribed textbooks and current professional guidance.

## Local preview
Run a static local server in this folder, for example:
`python -m http.server 8000`
Then open `http://localhost:8000`.

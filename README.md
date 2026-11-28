# Class Finder

Filter the university timetable by level, term, group, day, class type, subject and start time. Installable on Android and usable offline after the first visit.

**Website:** `https://feras-mo.github.io/class-finder/`

## For students

1. Open the website.
2. Choose your level, term and group.
3. To install it, tap **⋮ → Add to Home screen → Install**.

Open it once with internet before using it offline.

## Adding a timetable (maintainer)

You need a Gemini API key from [Google AI Studio](https://aistudio.google.com).

1. Open `https://feras-mo.github.io/class-finder/admin.html`.
2. Enter your API key, the level and the term (for example `Spring 2027`).
3. If the model is busy, change the **Model** box (`gemini-3.5-flash-lite` has worked).
4. Choose the PDF (50 MB maximum) and click **Read PDF**.
5. Compare the results with the PDF: several groups from the start, middle and end, and every listed problem.
6. Click **Download data.json**. The file must be named exactly `data.json`.
7. In this repository, choose **Add file → Upload files**, add `data.json` and commit.
8. Wait a few minutes and check that old and new timetables both appear.

**Notes**

- The same level and term **replaces** the existing timetable.
- Add one PDF at a time. Wait until it is online and refresh the admin page before the next.
- To undo a bad upload, open `data.json`, then **History**, and restore an earlier version.
- The reader expects timetables with numbered groups, in the same layout as the Level 2 PDF.

## Files

| File | Purpose |
|---|---|
| `index.html` | Student app |
| `admin.html` | Reads a PDF and produces `data.json` |
| `data.json` | All timetables |
| `sw.js` | Offline support |
| `manifest.json`, `icon-*.png` | App installation |

## Running locally

```bash
python -m http.server
```

Then open `http://localhost:8000`.

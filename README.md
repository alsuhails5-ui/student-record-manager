# Student Record Manager ⭐ — LF 2026

A responsive JavaScript app for the μLearn **Student Records: Filter, Sort & Analyze** task (200 Karma, `#evn-lf26-web-dev3`).

## Features
- Student records stored as an array of JavaScript objects (`name`, `muid`, `course`, `marks`).
- Initial table rendered dynamically with DOM manipulation.
- Search by student name.
- Filter by course and marks range.
- Sort by name (A–Z / Z–A) or marks (high–low / low–high).
- Live statistics: total visible students, average marks and topper.
- Reset filters and responsive layout.

## Before submitting — add your μID
1. Open `js/app.js`.
2. Find the first student record near the top:
   ```js
   { name: "Al Suhail", muid: "YOUR_MUID", course: "Computer Science", marks: 94 },
   ```
3. Replace `YOUR_MUID` with your exact μLearn ID. Do not use your GitHub username unless it is also your actual μLearn ID.
4. Save the file and refresh the page. Confirm your μID appears in the first row when sorted A–Z.

The other records are sample/demo data. You can edit their names, IDs, courses and marks in the same array.

## Run locally
This is a static HTML/CSS/JavaScript project. No npm install, API key, database, Supabase or Stripe is needed.

**Option 1 — easiest:** Double-click `index.html` and open it in a browser.

**Option 2 — VS Code:** Open the project folder and use the Live Server extension, if installed.

## Test checklist
- [ ] Initial table shows all 12 sample records.
- [ ] Search `Al Suhail` and confirm only your record appears.
- [ ] Search a name that does not exist and confirm the empty-state message appears.
- [ ] Choose each course filter.
- [ ] Set marks range to 80–100 and click Apply.
- [ ] Test all four sort options.
- [ ] Confirm total, average and topper change with the visible records.
- [ ] Click Reset filters and confirm all records return.
- [ ] Test at desktop and mobile widths.
- [ ] Replace `YOUR_MUID` before final submission.

## GitHub upload (PowerShell)
Open PowerShell in this project folder (the folder containing `index.html`) and run:

```powershell
git init
git add .
git commit -m "Build Student Record Manager"
```

Create a **new empty public repository** on GitHub named `student-record-manager` (do not initialize it with a README). Then run, replacing the username if needed:

```powershell
git branch -M main
git remote add origin https://github.com/alsuhails5-ui/student-record-manager.git
git push -u origin main
```

Your repository URL will be:
`https://github.com/alsuhails5-ui/student-record-manager`

If Git says `remote origin already exists`, run:
```powershell
git remote set-url origin https://github.com/alsuhails5-ui/student-record-manager.git
git push -u origin main
```

## Vercel deployment
1. Sign in to [Vercel](https://vercel.com/) using GitHub.
2. Click **Add New → Project**.
3. Import `student-record-manager`.
4. Framework Preset: **Other**.
5. Build Command: leave empty.
6. Output Directory: leave empty (or use `.` if Vercel requires a value).
7. Root Directory: `./`.
8. Click **Deploy**.

No environment variables are required. After deployment, open the generated Vercel URL and test search, filters and sorting again.

## μLearn submission
Post in `lf-task-submission` with:
- GitHub repository URL
- Live Vercel URL
- Hashtag: `#evn-lf26-web-dev3`

Suggested message:

> Completed the Student Record Manager task for LF 2026.
> 
> GitHub: [PASTE REPOSITORY URL]
> Live Demo: [PASTE VERCEL URL]
> 
> #evn-lf26-web-dev3

## Project structure
```text
student-record-manager/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── README.md
├── TESTING.md
└── .gitignore
```

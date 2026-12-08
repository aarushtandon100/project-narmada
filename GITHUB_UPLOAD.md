# How to Upload NarmadaMitra to GitHub

Your project files are clean and ready for GitHub (with `node_modules/`, `dist/`, and `.env` safely excluded via `.gitignore`).

## Option A: Download Export Zip & Upload via GitHub Website (No Git CLI Needed)

1. Download the pre-packaged clean project archive from your running app URL:
   - Open `<your-app-url>/narmadamitra-github-export.zip` in your browser (or download `public/narmadamitra-github-export.zip` from the workspace).
2. Unzip `narmadamitra-github-export.zip` on your computer.
3. Go to [github.com/new](https://github.com/new) and create a new repository (e.g. `narmadamitra-project-narmada`).
4. Click **uploading an existing file**, drag and drop all extracted files and folders (`src`, `index.html`, `package.json`, `README.md`, `PROMPTS.md`, etc.), and click **Commit changes**.

---

## Option B: Push Using Git Command Line

If you unzipped the project folder on your computer, open a terminal inside that folder and run:

```bash
git init
git add .
git commit -m "Initial commit: NarmadaMitra (Project Narmada)"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

---

## Deploying After Uploading

- **Vercel / Netlify (Recommended):** Connect your GitHub repository directly. Build command: `npm run build`, Output directory: `dist`.
- **Local Preview:**
  ```bash
  npm install
  npm run dev
  ```

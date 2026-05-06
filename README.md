# DOIT. — Dark Modern Task Manager

A sleek, dark-mode React task manager with priority levels, filters, progress tracking, and local storage persistence.

## ✨ Features

- Add tasks with **High / Medium / Low** priority
- Filter by status (All, Active, Completed) or by priority
- Live **progress bar** + stats (Total / Done / Pending)
- Tasks persist in `localStorage` across sessions
- Responsive design — works on mobile & desktop
- Built with React 18 + CSS custom properties

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ and npm installed

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## 📤 Push to GitHub

```bash
# 1. Initialize a git repo (if not already done)
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "Initial commit — DOIT. task manager"

# 4. Create a new repo on GitHub, then link it:
git remote add origin https://github.com/YOUR_USERNAME/doit-app.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## 🗂️ Project Structure

```
doit-app/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx        ← Main React component
│   ├── App.css        ← All component styles
│   ├── index.js       ← Entry point
│   └── index.css      ← Global styles & CSS variables
├── package.json
└── README.md
```

---

## 🎨 Design

- **Fonts**: Syne (display) + DM Sans (body) via Google Fonts
- **Color accent**: `#7c6dfa` (violet)
- **Priority colors**: Red (High), Amber (Medium), Green (Low)
- **Background**: `#0d0d10` with subtle noise texture + glow orb

---

## 📄 License

MIT — free to use and modify.

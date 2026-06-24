# Thamina Anzum A — Personal Portfolio

A modern, responsive personal portfolio website showcasing backend engineering, AI/ML work, and production projects.

**Live site:** Open `index.html` locally, or deploy to [GitHub Pages](https://pages.github.com/), Netlify, or Vercel.

---

## About

Software engineer focused on **backend systems** and **AI** — building resilient APIs, real-time data pipelines, and LLM-powered workflows for enterprise applications.

---

## Features

- Light, elegant UI with purple accent palette and Playfair Display + DM Sans typography
- Fully responsive layout (desktop → 600px mobile)
- Sticky navigation with scroll-aware active section highlighting
- Expandable project cards with animated detail panels
- Sections: Hero, Skills, Experience, Projects, Certifications, Education, Contact

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Markup** | Semantic HTML5 |
| **Styles** | CSS3 (custom properties, Grid, Flexbox, animations) |
| **Scripts** | Vanilla JavaScript (nav observer, project expand/collapse) |
| **Fonts** | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |

No build step, framework, or package manager required.

---

## Project Structure

```
├── index.html              # Main page
├── css/
│   ├── main.css            # Entry point (imports all stylesheets)
│   ├── variables.css       # Design tokens & colors
│   ├── base.css            # Reset, typography, layout
│   ├── components.css      # Buttons, chips, cards
│   ├── sections.css        # Section-specific styles
│   └── responsive.css      # Breakpoints
├── js/
│   ├── main.js             # Nav scroll highlighting
│   └── projects.js         # Project card expand/collapse
├── assets/
│   ├── profile.jpg         # Hero portrait
│   ├── education-illustration.svg
│   └── hero-illustration.svg
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/thaminaanzum/thamina-anzum.git
cd thamina-anzum
```

### 2. Open locally

**Option A — Direct open (Chrome on Windows):**

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" "index.html"
```

**Option B — Local server (recommended):**

```bash
python -m http.server 8080
# Visit http://localhost:8080
```

**Option C — VS Code / Cursor Live Server**

Right-click `index.html` → **Open with Live Server**.

---

## Customization

| What to change | Where |
|----------------|-------|
| Profile photo | Replace `assets/profile.jpg` |
| LinkedIn URL | `index.html` → Contact section |
| GitHub URL | `index.html` → Contact section |
| Project GitHub link | Federated Learning card → `project-detail__link` |
| Colors & fonts | `css/variables.css` |

---

## Featured Projects

### AI-Powered Signals & Actions Platform
Real-time intelligence platform — Python, OpenAI, MongoDB, Langfuse, Quart. Built at Celeredge Inc.

### Federated Learning Self-Healing Smart Grid
Privacy-preserving fault detection with federated LSTM autoencoders — [View on GitHub](https://github.com/thamina-anzum/Federeated-Anomaly-Detection)

---

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from branch** → `main` → `/ (root)`
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

---

## Contact

- **Email:** thaminaanzum475@gmail.com
- **LinkedIn:** [linkedin.com/in/thamina-anzum](https://www.linkedin.com/in/thamina-anzum/)
- **GitHub:** [github.com/thaminaanzum](https://github.com/thaminaanzum) · [github.com/thamina-anzum](https://github.com/thamina-anzum)

---

## License

This project is open source and available for personal portfolio use.  
© 2026 Thamina Anzum A

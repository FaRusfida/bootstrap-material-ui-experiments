# Experiment-4: Responsive Navigation Bar Using Component Library

**Aim:** To design a responsive navigation bar using a UI component library (Bootstrap).

This project is a **TaskMaster** landing page built with **React**, **Vite**, **React Router**, and **Bootstrap** (via `react-bootstrap`).

---

## Procedure (as per experiment)

1. **Import Navbar component** — A dedicated `Navbar` component is in `src/components/Navbar.jsx`, using `react-bootstrap`'s `Navbar`, `Nav`, `NavDropdown`, `Form`, etc.
2. **Add navigation links** — Home, Features, Pricing, and a "More" dropdown (About, Contact) plus a "Search Tasks" form.
3. **Ensure responsiveness** — The navbar uses `expand="lg"` and a toggler, so it collapses into a hamburger menu on smaller screens.

---

## Tech Stack

- **React** (with Vite)
- **React Router DOM** (routing + 404 / error handling)
- **Bootstrap** — `import 'bootstrap/dist/css/bootstrap.min.css'` in `src/main.jsx`
- **React-Bootstrap** (Navbar, Container, Card, etc.)
- **React Icons** (FaTasks, FaUsers, FaChartLine on Features page)

---

## How to Run (VS Code / Terminal)

### 1. Open the project in VS Code

- Open folder: `EXPERIMENT_2/exp-4` (this folder).

### 2. Install dependencies (if not already done)

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

- Vite will print a URL like `http://localhost:5173`. Open it in your browser.

### 4. Build for production (optional)

```bash
npm run build
```

- Output goes to `dist/`. Use `npm run preview` to serve it locally.

---

## Project Structure

```
exp-4/
├── src/
│   ├── components/
│   │   └── Navbar.jsx      ← Responsive navbar (Experiment-4 component)
│   ├── pages/
│   │   ├── Home.jsx        ← Hero + “Why Choose TaskMaster”
│   │   ├── Features.jsx    ← Key Features (Task Tracking, Collaboration, Analytics)
│   │   ├── Pricing.jsx     ← Free / Pro / Enterprise plans
│   │   ├── About.jsx       ← About + Contact form
│   │   ├── NotFound.jsx    ← 404 page
│   │   └── ErrorPage.jsx   ← Generic error (errorElement)
│   ├── App.jsx             ← Layout: Navbar + Outlet + Footer
│   ├── main.jsx            ← Router + Bootstrap CSS import
│   └── index.css           ← Section gradients, card styles
├── index.html
├── package.json
└── README.md
```

---

## Routes

| Path       | Page                      |
| ---------- | ------------------------- |
| `/`        | Home (hero + CTA)         |
| `/features`| Key Features (cards)      |
| `/pricing` | Choose Your Plan          |
| `/about`   | About + Contact form      |
| `/contact` | Same as About             |
| `*`        | 404 Not Found             |

- Unhandled route errors use `errorElement` → `ErrorPage.jsx`.

---

## Bootstrap Usage

- **Navbar:** `navbar`, `navbar-expand-lg`, `navbar-toggler`, `navbar-collapse`, `navbar-brand`, `nav-link`, `dropdown`, search form.
- **Layout:** `Container`, `Row`, `Col`, `Card`, `Button`, `Form`.
- **Utilities:** `bg-primary`, `bg-dark`, `shadow-sm`, `rounded-pill`, etc.

Bootstrap CSS is imported in `src/main.jsx`:

```js
import 'bootstrap/dist/css/bootstrap.min.css';
```

---

## Notes for Beginners

- Run `npm install` before `npm run dev` if you clone or open the project fresh.
- If you see **“spawn EPERM”** or similar when running `npm run dev` / `npm run build`, try:
  - Closing antivirus temporarily, or
  - Running VS Code / terminal as Administrator, or
  - Using a different terminal (e.g. PowerShell vs CMD).
- The **Search** bar in the navbar is UI-only (no backend). Form submit is prevented; you can hook it to a search page later.

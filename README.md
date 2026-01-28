# UI Design Lab - Component Libraries
**UI Design Using Component Libraries**

Repository for 4 hands-on experiments demonstrating responsive UI creation with **Bootstrap** and **Material UI** in React (Single Page Applications).

All experiments are placed in separate folders: `exp-1` to `exp-4`.

## Experiments Overview

| Exp | Folder     | Title                                      | Library used     | Main Components / Focus                  |
|-----|------------|--------------------------------------------|------------------|------------------------------------------|
| 1   | exp-1      | Designing UI Using Bootstrap Components    | Bootstrap        | Buttons, cards, forms, responsive SPA    |
| 2   | exp-2      | Card-Based Layout Using Bootstrap          | Bootstrap        | Cards + grid, dynamic/multiple cards     |
| 3   | exp-3      | UI Design Using Material UI Components     | Material UI      | Buttons, text fields, cards, layouts     |
| 4   | exp-4      | Responsive Navigation Bar                  | Bootstrap / MUI  | Navbar, responsive collapse/hamburger    |

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Designing UI Using Bootstrap Components

### Experiment 1: Designing UI Using Bootstrap Components  
**Folder:** `exp-1`

#### Aim
To design a responsive single-page user interface using **Bootstrap** components in a React application, demonstrating the use of cards, forms, input groups, buttons, responsive layout utilities, and icons.

#### Objectives Achieved
- Integrated Bootstrap 5 via CDN (`bootstrap.min.css`)
- Created a centered, responsive login card layout using Bootstrap grid and utility classes
- Used Bootstrap form components (form-label, input-group, form-control, form-check)
- Implemented visually appealing input groups with icons (Bootstrap Icons)
- Added responsive behavior (mobile-friendly stacking and sizing)
- Styled buttons with different variants (success, outline-warning, secondary)
- Used card components with header, body, and footer for structured presentation
- Applied shadow, border, and color utilities for modern look

#### Key Bootstrap Components & Classes Used
- `card`, `card-header`, `card-body`, `card-footer`
- `container`, `row`, `col-md-6 col-lg-5 col-xl-4`
- `btn`, `btn-success`, `btn-outline-warning`, `btn-secondary`, `btn-lg`, `w-100`
- `input-group`, `input-group-text`, `form-control`, `form-label`, `form-check`
- `d-flex`, `align-items-center`, `justify-content-center`, `min-vh-100`
- `shadow-lg`, `border-0`, `bg-success`, `text-white`, etc.
- Bootstrap Icons (`bi bi-*`)

#### Features of the Implemented UI
- Centered secure login form with modern card design
- Email & password fields with leading icons
- Remember me checkbox + Forgot password link
- Prominent green "Sign In Securely" button
- Google login & Guest mode options
- "Create account" link in footer
- Responsive layout (card narrows on larger screens, full-width on mobile)

#### How to Run
```bash
cd exp-1
npm install
npm start
```
→ Opens at http://localhost:3000

#### Screenshots

**Experiment 1 - Full login card centered:**

![Experiment 1 - Full login card centered](screenshots/image.png)

**Experiment 1 - login card after entering the data:**

![Experiment 1 - login card after entering the data](screenshots/image-1.png)

#### Folder Structure (exp-1)

```
exp-1/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js               ← main login component
│   ├── App.css              ← default CRA styles (mostly unused)
│   ├── index.js             ← Bootstrap CSS imported here
│   ├── index.css
│   └── ... (other default files)
├── package.json
└── README.md                (optional – per experiment readme)
```

---

# Card-Based Layout Using Bootstrap

### Experiment 2: Card-Based Layout Using Bootstrap  
**Folder:** `exp-2`

#### Aim
To create a responsive card-based UI layout using **Bootstrap** components, specifically demonstrating the card component combined with the grid system to display multiple cards dynamically.

#### Objectives Achieved
- Used Bootstrap's responsive grid (`row-cols-*` + `col`) for automatic column adjustment
- Dynamically rendered multiple cards using `.map()` on an array of data
- Integrated high-quality external images with proper sizing and object-fit
- Applied Bootstrap card components with image, title, text, and **interactive "Read more" links**
- Added custom hover effects, gradients, shadows, and transitions for modern polish
- Ensured full responsiveness (1 column on mobile → 3 columns on medium+ screens)
- Created an elegant, nature-themed layout with centered heading and consistent styling

#### Key Bootstrap Components & Classes Used
- `container`, `my-5`
- `row row-cols-1 row-cols-md-3 g-4` (responsive card grid)
- `col`, `card h-100 shadow-sm border-0 rounded-4 overflow-hidden`
- `card-img-top`, `card-body`, `card-title`, `card-text`
- `btn btn-primary mt-auto stretched-link`
- Utility classes: `text-center`, `d-flex`, `flex-column`, `flex-grow-1`

#### Features of the Implemented UI
- **Theme**: "Mother Nature" – serene landscape cards (Lake, Tree, Hill)
- Each card includes:
  - High-resolution hero image (Unsplash)
  - Poetic caption overlay on image (with gradient)
  - Title in bold green
  - Descriptive text
  - **"Read more about this" button** that links to the corresponding Wikipedia page (opens in new tab with `target="_blank"`)
- Cards lift, scale, and gain deeper shadow on hover
- Fully responsive: stacks vertically on mobile, shows 3-column grid on desktop
- Clean typography (Georgia serif for heading) and nature-inspired colors

#### How to Run
```bash
cd exp-2
npm install          # or pnpm install / yarn
npm run dev          # Vite opens at http://localhost:5173 (or similar)
```

#### Screenshots

**Experiment 2 - 3-column grid layout:**

![Experiment 2 - 3-column grid layout](screenshots/image-2.png)

**Experiment 2 - Hover + link example:**

![Experiment 2 - Hover + link example](screenshots/image-3.png)

**Experiment 2 - Hover + link example (button directs to Wikipedia):**

![Experiment 2 - Hover + link example (button directs to Wikipedia)](screenshots/image-4.png)

#### Folder Structure (exp-2)

```
exp-2/
├── node_modules/
├── public/
│   └── vite.svg          (default)
├── src/
│   ├── assets/           
│   ├── App.jsx           ← main component with card data & rendering
│   ├── App.css           ← custom hover effects, button gradients, etc.
│   ├── index.css         (may be minimal)
│   ├── main.jsx          ← Bootstrap CSS imported here + ReactDOM
│   └── ...
├── index.html
├── package.json
├── vite.config.js
└── README.md             (optional per-experiment readme)
```
---

# UI Design Using Material UI Components

### Experiment 3: UI Design Using Material UI Components  
**Folder:** `exp-3`

#### Aim
To design a modern, responsive user interface using **Material UI** (@mui/material) components in React, following Google's Material Design principles.  
The implementation demonstrates a fully functional **To-Do List** application built entirely with MUI components.

#### Objectives Achieved
- Integrated Material UI with custom theme (light/dark mode toggle)
- Used layout components (`Container`, `Box`, `AppBar`, `Toolbar`)
- Built interactive form/input elements (`TextField`, `Button`)
- Created dynamic lists with state management (`List`, `ListItem`, `Checkbox`)
- Added editing, deletion, completion toggling, and filtering
- Implemented stats display (`Chip`), filter controls (`ToggleButtonGroup`), and confirmation dialog (`Dialog`)
- Persisted data using localStorage
- Provided dark mode support with theme switching
- Ensured responsive, accessible, and polished UI with minimal custom CSS

#### Key Material UI Components Used
- **Layout & Structure**: `ThemeProvider`, `CssBaseline`, `AppBar`, `Toolbar`, `Container`, `Box`
- **Inputs & Buttons**: `TextField`, `Button`, `IconButton`, `ToggleButton`, `ToggleButtonGroup`
- **Lists & Items**: `List`, `ListItem`, `ListItemButton`, `ListItemIcon`, `ListItemText`, `Checkbox`
- **Icons**: `AddIcon`, `EditIcon`, `DeleteIcon`, `Brightness4Icon`, `Brightness7Icon`
- **Feedback & Utils**: `Chip`, `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`
- Custom theme with `createTheme` for dark/light mode

#### Features of the Implemented UI
- **Persistent To-Do List** — tasks saved in localStorage (reload-safe)
- Add new tasks via input + Enter key / button
- Mark tasks as completed (strikethrough + checkbox)
- Inline editing of tasks
- Delete individual tasks
- Filter: All / Pending / Completed
- Real-time stats chips (Total, Pending, Completed)
- Dark mode toggle in AppBar
- Clear completed tasks or clear all (with confirmation dialog)
- Responsive layout (max-width md container, flex wrapping)
- Modern Material Design look with shadows, rounded corners, and color feedback

#### How to Run
```bash
cd exp-3
npm install          # installs @mui/material, @mui/icons-material, @fontsource/roboto, etc.
npm start            # opens at http://localhost:3000
```

#### Screenshots

**Light mode:**

![Light mode](screenshots/image-5.png)

**Dark mode:**

![Dark mode](screenshots/image-6.png)

**Adding a new task (focus on input):**

![Adding a new task (focus on input)](screenshots/image-7.png)

**Multiple pending tasks:**

![Multiple pending tasks](screenshots/image-8.png)

**Mixed tasks (one completed, two pending):**

![Mixed tasks (one completed, two pending)](screenshots/image-9.png)

**Pending filter active:**

![Pending filter active](screenshots/image-10.png)

**One task marked as completed:**

![One task marked as completed](screenshots/image-12.png)

**Deleted/Cleared the completed task:**

![Deleted/Cleared the completed task](screenshots/image-13.png)

**Confirmation dialog when clicking Clear All Tasks:**

![Confirmation dialog when clicking Clear All Tasks](screenshots/image-14.png)


#### Folder Structure (exp-3)

```
exp-3/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js               ← main To-Do List component
│   ├── App.css              ← default CRA styles (mostly unused)
│   ├── index.js             ← Roboto fonts imported here
│   ├── index.css
│   └── ... (other default files)
├── package.json             ← includes @mui/* dependencies
└── README.md                (optional per-experiment readme)
```
---

# Responsive Navigation Bar

### Experiment 4: Responsive Navigation Bar Using Component Library  
**Folder:** `exp-4`

#### Aim
To design a **responsive navigation bar** using a UI component library, ensuring proper collapse behavior on mobile devices, active link highlighting, dropdown menu, and search functionality.

#### Objectives Achieved
- Used **react-bootstrap** to implement a modern, responsive Navbar component
- Created a multi-page single-page application (SPA) structure with **React Router**
- Added navigation links: Home, Features, Pricing, and a "More" dropdown (About & Contact)
- Included a functional search form inside the navbar
- Implemented active link styling using `NavLink` and conditional class names
- Ensured full responsiveness: navbar collapses into a hamburger menu on smaller screens
- Fixed navbar at the top (`fixed="top"`) with proper content offset (`pt-5`)
- Styled with Bootstrap primary theme + dark mode (`data-bs-theme="dark"`)
- Added a consistent footer and clean page layout across all routes
- Created a complete multi-page app structure with routing (Home, Features, Pricing, About)

#### Key Components & Features Used
**react-bootstrap** components:
- `Navbar`, `Navbar.Brand`, `Navbar.Toggle`, `Navbar.Collapse`
- `Nav`, `Nav.Link`, `NavDropdown`, `NavDropdown.Item`
- `Form`, `Form.Control`, `Button`
- `Container` (fluid)

**React Router** features:
- `Link`, `NavLink` (for active link styling)
- `createBrowserRouter`, `RouterProvider`, `Outlet`
- Nested routes with error handling (`errorElement`)

Other:
- Responsive behavior with `expand="lg"`
- Search form (non-functional demo)
- Consistent dark navbar + shadow
- Multi-page feel (Home, Features, Pricing, About, Contact)
- Active route styling via `NavLink` className callback

#### Pages Included in the Project
- **Home** – Hero section with call-to-action
- **Features** – Card-based feature showcase
- **Pricing** – Pricing plans with highlighted Pro card
- **About / Contact** – About text + contact form
- **Not Found (404)** – Custom error page
- **Global Error Boundary** – Fallback for route errors

#### How to Run
```bash
cd exp-4
npm install
npm run dev          # Vite → opens at http://localhost:5173
```

#### Screenshots

**Home: Hero section with productivity message**

![Home: Hero section with productivity message](screenshots/image-15.png)

**Features page: Key features cards visible**

![Features page: Key features cards visible](screenshots/image-16.png)

**Pricing page: Plan cards displayed**

![Pricing page: Plan cards displayed](screenshots/image-17.png)

**About: Contact form & description**

![About: Contact form & description](screenshots/image-18.png)

#### Folder Structure (exp-4)

```
exp-4/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── assets/                     
│   ├── components/
│   │   └── Navbar.jsx              ← main responsive navbar
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Features.jsx
│   │   ├── Pricing.jsx
│   │   ├── About.jsx
│   │   ├── NotFound.jsx
│   │   └── ErrorPage.jsx
│   ├── App.jsx                     ← main layout with Navbar + Outlet + footer
│   ├── main.jsx                    ← router setup + Bootstrap import
│   ├── App.css                     ← minimal custom styles
│   └── index.css                   ← global styles & gradients
├── vite.config.js
├── package.json
└── README.md                       (optional)
```

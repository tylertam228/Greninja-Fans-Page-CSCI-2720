# Greninja Fans Page — CSCI 2720

A course assignment project themed around Greninja, built with HTML5, Bootstrap, CSS, JavaScript, and TypeScript. It implements requirements 1–7E and uses a Simple Web Server to save/load comment data.

> Copyright: All Pokémon content & images © Nintendo/Game Freak.
>
> Reference: [Bulbapedia — Greninja](https://bulbapedia.bulbagarden.net/wiki/Greninja_(Pok%C3%A9mon))

---

## Project Structure

```
comments.json
index.html
script.js
styles.css
(Optional)  Problem 2E & 7E/
  styles_e.css
  timer.js
  timer.ts
  tsconfig.json
images/
```

- `index.html`: Main page structure with Bootstrap, Icons, Google Fonts, semantic sections and components.
- `styles.css`: Primary styles (header background image, section background colors, navbar link decoration, Spotlight panel, comment styles, etc.).
- `(Optional)  Problem 2E & 7E/styles_e.css`: Navbar logo hover animation (translate and fade).
- `script.js`: Dynamic features (task bar show/hide, font size control, Spotlight, Bootstrap Modal time, comment validation/save/load).
- `comments.json`: Comment data file (JSON).
- `(Optional)  Problem 2E & 7E/timer.ts`: TypeScript timer class (updates footer duration every second).
- `(Optional)  Problem 2E & 7E/timer.js`: Compiled JavaScript from TypeScript (loaded in `index.html`).
- `(Optional)  Problem 2E & 7E/tsconfig.json`: TypeScript compiler options (ES2017, DOM, strict, etc.).
- `images/`: Page images (Poké Ball, Greninja, evolution line, move GIF, etc.).

---

## Requirements Mapping (1, 2, 2E, 3, 4, 5, 6, 7E)

### 1. HTML elements and semantic elements

- Required HTML elements:
  - Heading (`<h1>…<h3>`): e.g., the main `Greninja` title and section headings.
  - List (`<ul> / <li>`): e.g., “How to Obtain” and basic info lists.
  - Table (`<table>`): stats and type effectiveness tables.
  - Hyperlink (`<a>`): Bulbapedia reference in footer; navbar anchor links.
  - Image (`<img>`): Greninja, evolution characters, move GIF, Poké Ball icon.

- Semantic elements used properly:
  - `<header>`: hero section with title and background image.
  - `<nav>`: Bootstrap navbar with links.
  - `<main>`: main content wrapper.
  - `<section>`: thematic sections (Basic Info / Evolution / Stats / Moves / Comments).
  - `<aside>`: supplemental info panel (Ninja Move facts).
  - `<footer>`: copyright, reference, and duration timer.

### 2. Bootstrap / CSS styling

1. Bootstrap Grid: `.container` / `.row` / `.col-md-*` used to build layouts (e.g., Basic Info two-column, evolution). At least one column (e.g., `col-md-6`) is decorated by Bootstrap.
2. Header background image: in `styles.css` via `background-image: url('images/pokeball.jpeg');`.
3. Section background colors: `#basic-info` / `#evolution` / `#stats` / `#moves` each has a distinct background.
4. Navbar link decoration: `.nav-link` color and hover effects in `styles.css`.
5. Customized fonts and icons:

- Google Fonts: Orbitron, Roboto.
- Bootstrap Icons: stars, droplet, clock, etc.


### 2E. Navbar logo hover animation

- Only the logo (`.navbar-brand.logo`) responds; other navbar parts remain unchanged.
- Implemented in `styles_e.css` (1-second animation):
  - `transform: translateX(10%);` (translate right by 10% of width).
  - `opacity: 0.5;` (slight fade-out).
  - `transition: transform 1s, opacity 1s;`


### 3. Dynamic contents

- Task 0 (Show/Hide): `#toggle-tasks-btn` toggles `#task-buttons-bar` visibility and button text (Show/Hide).
- Task 1 (Font Size ±): two buttons adjust text within `<main>` by ±1px; min 8px, max 32px. Navbar and task bar are not affected.
- Task 2 (Spotlight): prompts for input; non-empty text is added to the fixed Spotlight panel (top-right, scrollable).
- Task 3 (Bootstrap Modal): opens a centered Modal showing the current time as a static string (computed when shown; no live updates).


### 4. Submit comments

- Form fields: Email (`<input type="email">`), Color (Radio: Red/Green/Yellow/Blue), Comment (`<textarea>`).
- “Add Comment” appends the new comment (with email and color) to the bottom of existing comments and then clears the form.
- Default comments and a data file are allowed: `comments.json` includes an example.


### 5. Validation (avoid incorrect submissions)

- Prevent issues:
  - Incorrect email format (Regex).
  - Empty email/comment.
  - No color selected.
- Invalid inputs trigger alerts and block submission.


### 6. Save and load comments (automatic)

- Simple Web Server + Fetch:
  - Load: on page load, fetch `/comments.json` and render items into `#comments-list`.
  - Save: on submission, `PUT` the updated list to `/comments.json` (load existing, append new, overwrite), then reload comments.
- Data format: JSON.
- Failure handling: prompts users to ensure Simple Web Server is running with proper permissions.


### 7E. TypeScript class (update footer every second)

- Class: `DurationTimer` in `(Optional)  Problem 2E & 7E/timer.ts`.
  - Binds to `#duration-timer` and updates HH:MM:SS every second.
  - Stops on `beforeunload`.
- Compilation: `timer.js` and `tsconfig.json` provided; `index.html` includes `timer.js`.
- Note: Must be implemented in TypeScript and compiled to JavaScript; direct JS implementation does not receive credit.


---

## How to run (Simple Web Server)

This project requires a Simple Web Server to enable file read/write for comments.

- Use Simple Web Server (macOS users: do NOT download from the App Store version).
- Start the server at the project root (where `index.html` and `comments.json` reside).
- Ensure the following settings are enabled:
  - Enable: Allow file upload
  - Enable: Allow replacing files
  - Enable: Allow deleting file
- Open the browser and navigate to `index.html`. On load, comments from `comments.json` are displayed; after submitting a new comment, it is saved and the list reloads automatically.

> If saving fails, verify the three settings above are enabled and that `comments.json` exists at the server root.

---

## (Optional) TypeScript build

The project includes the compiled `timer.js`. To recompile `timer.ts`, install TypeScript and build using the provided `tsconfig.json`:

```powershell
# Install TypeScript (dev dependency)
npm install -D typescript

# Compile in the (Optional)  Problem 2E & 7E/ directory using tsconfig.json
npx tsc -p "(Optional)  Problem 2E & 7E/tsconfig.json"
```

- Output will be written to the same folder (`outDir: ./`), producing/updating `timer.js`.

---

## Usage tips

- The “Problem 3: Dynamic Feature Controls” panel can be toggled with the Show/Hide button.
- Font size adjustments affect content within `<main>` only (8px–32px).
- The Spotlight panel is fixed-position and supports multiple items with scrolling.
- The Modal shows the current time as a static string when opened.
- Comment color is reflected by the colored left border (Red/Green/Yellow/Blue).

---

## Copyright & Reference

- All Pokémon content & images © Nintendo/Game Freak.
- Reference: Bulbapedia — Greninja

# ♔ Miami Condo Kings

A responsive real estate agency landing page built with **HTML5**, **SCSS**, and **vanilla JavaScript**, following **BEM** methodology.

🔗 **[View live demo](https://yuliia-nudyk.github.io/miami-layout/)**

<img src="src/images/homePageMobile.png" alt="Miami Condo Kings preview mobile" width="350">

<img src="src/images/homePageDesktop.png" alt="Miami Condo Kings preview desktop" width="700">

## 📝 Description

Miami Condo Kings is a real estate agency landing page showcasing premium properties across Miami. The layout presents the agency's story, a curated property gallery, client testimonials, and a contact form — built mobile-first and fully adapted for desktop screens.

### Features

- Mobile-first responsive layout, adapted for desktop screens
- Interactive mobile navigation menu with background scroll lock
- Property gallery with hover effects and consistent aspect-ratio image previews
- Client testimonials section with circular photo framing
- Contact form with client-side validation and reset on submit
- Accessible markup with descriptive alt text and labeled icon links
- Secure external links opened in a new tab

## 🛠 Technologies

- HTML5 (semantic markup, BEM naming)
- SCSS (Sass) — partials architecture with variables and mixins
- JavaScript (Vanilla JS, ES6+)
- Parcel — zero-config bundler

## 💡 Technical highlights

- **BEM-structured SCSS partials** organized in an ITCSS-inspired import order (reset → variables/mixins → shared utility blocks → page blocks) within a single `main.scss` entry point.
- **CSS-only mobile menu** — implemented with the `:target` pseudo-class and a URL hash, requiring only a few lines of JavaScript to sync a body class for scroll locking.
- **Aspect-ratio image containers** using the padding-bottom technique on mobile, switching to a fixed height via a custom `on-desktop` mixin.
- **Circular photo framing without cropping utilities** — achieved purely with CSS Grid column spans centering the image, combined with `border-radius` and `object-fit`.

## 🚀 Running locally

1. Clone the repository:

```bash
git clone https://github.com/yuliia-nudyk/miami-layout.git
```

2. Navigate to the project folder:

```bash
cd miami-layout
```

3. Install dependencies:

```bash
npm install
```

4. Run the project locally:

```bash
npm start
```

This will launch the project via Parcel, which automatically compiles SCSS to CSS and serves the app with hot reload.

## 📂 Project structure

```
├── src/
│   ├── images/
│   ├── scripts/
│   │   └── main.js
│   ├── styles/
│   │   ├── blocks/
│   │   │   └── ...
│   │   ├── main.scss
│   │   ├── reset.scss
│   │   ├── _variables.scss
│   │   └── _mixins.scss
│   └── index.html
└── README.md
```

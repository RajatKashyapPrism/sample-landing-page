# 🚀 Astro Landing Page — Copilot Chat Setup Guide

Use this file as a prompt script for GitHub Copilot Chat in VSCode.
Open a new empty folder in VSCode, open Copilot Chat, and run the prompts below **in order**.

---

## Step 0 — Prerequisites (do this manually once)
```bash
node -v        # Must be 18+
npm -v         # Must be 9+
```

Install these VSCode extensions:
- **GitHub Copilot** + **GitHub Copilot Chat**
- **Astro** (astro-build.astro-vscode)
- **Prettier - Code formatter** (esbenp.prettier-vscode)
- **Figma for VS Code** (figma.figma-vscode-extension)

---

## Step 1 — Scaffold the Astro project

Paste into **Copilot Chat**:
```
Initialize a new Astro project in the current folder using `npm create astro@latest .` with:
- Template: Empty
- TypeScript: No
- Install dependencies: Yes
- Initialize git: Yes

Then show me the generated folder structure.
```

---

## Step 2 — Create the folder structure

Paste into **Copilot Chat**:
```
Inside src/, create the following empty files with a placeholder comment in each:

src/
  components/
    Header.astro
    Footer.astro
    Hero.astro
    LeadForm.astro
    Button.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro
    thank-you.astro
  lib/
    api.js
  styles/
    global.css
```

---

## Step 3 — Build BaseLayout

Paste into **Copilot Chat**:
```
In src/layouts/BaseLayout.astro, create a base layout that:
- Accepts a `title` prop (default "Landing Page")
- Has <html lang="en">, <head>, <body> structure
- Imports and renders Header.astro and Footer.astro
- Uses <slot /> inside <main> for page content
- Links to /styles/global.css
- Includes charset, viewport, and og:title meta tags
```

---

## Step 4 — Build Header and Footer

Paste into **Copilot Chat**:
```
In src/components/Header.astro:
- Logo text on left (`siteName` prop, default "Brand")
- Nav with 3 links: Home (/), About (#about), Contact (#contact)
- Mobile hamburger menu using only vanilla JS + CSS
- Use CSS custom properties for colors

In src/components/Footer.astro:
- Dynamic copyright year via JS
- 3 social links (placeholder hrefs): Twitter, LinkedIn, Instagram
- Centered, minimal styling
```

---

## Step 5 — Build Hero and Button

Paste into **Copilot Chat**:
```
In src/components/Button.astro:
- Props: `href`, `label`, `variant` (primary/secondary)
- Renders as an <a> tag styled as a button

In src/components/Hero.astro:
- Props: `headline`, `subheadline`, `ctaText` (default "Get Started"), `ctaHref` (default "#contact")
- Full-width, large centered text layout
- Uses Button.astro for the CTA
```

---

## Step 6 — Build the Lead Capture Form

Paste into **Copilot Chat**:
```
In src/lib/api.js, create an async `submitLead(data)` function that:
- Accepts { name, email, message }
- POSTs to '/api/lead' as JSON
- Returns parsed response
- Throws a readable error on failure

In src/components/LeadForm.astro:
- Fields: Name, Email, Message (textarea)
- Submit calls submitLead() via a <script> tag (vanilla JS only)
- Shows loading state on button during submit
- Shows success or error message after
- No React/Vue
```

---

## Step 7 — Build the pages

Paste into **Copilot Chat**:
```
In src/pages/index.astro:
- Use BaseLayout (title="Home | Brand")
- Sections in order: Hero, #about placeholder, #contact with LeadForm
- Use realistic placeholder copy in Hero props

In src/pages/thank-you.astro:
- Use BaseLayout (title="Thank You | Brand")
- Centered thank-you message + link back to home
- No form or hero needed
```

---

## Step 8 — Global styles + CSS tokens

Paste into **Copilot Chat**:
```
In src/styles/global.css:
- CSS custom properties: primary/secondary color, text, background, font-heading, font-body, spacing-sm/md/lg/xl, border-radius
- Minimal CSS reset (box-sizing, margin 0)
- Utility classes: .container (max-width 1200px, centered), .section (vertical padding), .text-center
- Responsive typography with clamp() for h1–h3 and p
- Tokens should be easy to swap from Figma variables
```

---

## Step 9 — VSCode config + Prettier

Paste into **Copilot Chat**:
```
Create .vscode/settings.json with:
- formatOnSave: true
- defaultFormatter: Prettier
- Astro file association
- Rulers at 80 and 120
- tabSize: 2

Create .prettierrc with:
- singleQuote: true
- semi: false
- tabWidth: 2
- prettier-plugin-astro

Then run: npm install --save-dev prettier prettier-plugin-astro
```

---

## Step 10 — Run and verify

Paste into **Copilot Chat**:
```
Run `npm run dev`. Tell me:
1. The local URL
2. Any errors
3. Available routes

Fix any errors that appear.
```

---

## Step 11 — Drop in Figma MCP components

Paste into **Copilot Chat** each time you bring in a Figma component:
```
I'm pasting a Figma MCP-generated component below. Please:
1. Save it as a .astro file in src/components/
2. Replace hardcoded colors/spacing with CSS custom properties from global.css
3. Replace hardcoded text with Astro props (with sensible defaults)
4. Use Button.astro for any CTA buttons

[PASTE FIGMA MCP OUTPUT HERE]
```

---

## Repeat prompt — Adding new pages
```
Create src/pages/[PAGE-NAME].astro for [DESCRIBE PURPOSE].
- Use BaseLayout
- Reuse components from src/components/ where possible
- New sections go in new .astro files
- Zero JS unless interactivity is needed
- Match tokens in global.css
```

---

## Final project structure
```
my-landing/
├── .vscode/settings.json
├── public/
│   ├── fonts/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Button.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   └── LeadForm.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   └── api.js
│   ├── pages/
│   │   ├── index.astro
│   │   └── thank-you.astro
│   └── styles/
│       └── global.css
├── .prettierrc
├── astro.config.mjs
└── package.json
```

---

*Each prompt is self-contained. Copilot Chat handles all file creation and code. You just paste, review, and confirm.*
# Cook Around the World

A modern multi-page global recipe website that teaches people how to cook iconic dishes from every continent. Built with TanStack Start and deployed on Netlify.

## Features

- **18 Recipes across 6 Continents** — Africa, Asia, Europe, North America, South America, and Oceania
- **Full Recipe Pages** — ingredients, step-by-step instructions, cooking videos, chef's tips, and ingredient shopping guides
- **Search & Filter** — search by food name, country, or continent; filter by meal type and difficulty
- **User Accounts** — sign up, log in, and save favourite recipes via Netlify Identity
- **Saved Recipes Dashboard** — personal dashboard showing all bookmarked recipes
- **Contact Form** — handled by Netlify Forms
- **Responsive Design** — mobile-first with warm food colours, rounded cards, and smooth animations

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Authentication | Netlify Identity (`@netlify/identity`) |
| Data Storage | Netlify Blobs (saved recipes) |
| Forms | Netlify Forms |
| Deployment | Netlify |

## Getting Started

```bash
npm install
npm run dev       # Start dev server on port 3000
npm run build     # Production build
```

> **Note:** Netlify Identity authentication and Netlify Blobs only work on deployed Netlify environments, not on localhost. For local development, the UI renders correctly but auth features require a Netlify deploy preview.

## Environment Variables

None required for local development. On Netlify, Identity and Blobs are automatically configured.

## Project Structure

```
src/
├── components/       # Shared UI components (Nav, Footer, RecipeCard, etc.)
├── data/             # Recipe and continent data
├── lib/              # Auth utilities, identity context, saved recipes server fns
├── middleware/       # TanStack Start auth middleware
└── routes/           # File-based routes (pages)
    ├── recipe/       # Dynamic recipe detail pages
    └── ...           # Continent pages, home, about, contact, login, saved recipes
public/
└── contact-form.html # Netlify Forms static skeleton
```

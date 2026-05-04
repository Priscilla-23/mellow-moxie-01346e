# AGENTS.md — Cook Around the World

This document provides an overview of the project architecture, conventions, and key decisions for AI agents and developers working on this codebase.

## Project Overview

A multi-page global recipe website built with TanStack Start on Netlify. Users can explore 18 recipes across 6 continents, watch cooking videos, get ingredient shopping suggestions, and save favourite recipes after logging in.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Auth | Netlify Identity (`@netlify/identity`) |
| Storage | Netlify Blobs (`@netlify/blobs`) |
| Forms | Netlify Forms (static skeleton in `public/contact-form.html`) |
| Language | TypeScript 5.7 (strict mode) |

## Directory Structure

```
src/
├── components/
│   ├── Nav.tsx                 # Responsive top nav with auth state
│   ├── Footer.tsx              # Site footer with social links
│   ├── RecipeCard.tsx          # Recipe card with save/unsave bookmark
│   ├── ContinentCard.tsx       # Clickable continent card for home page
│   ├── ContinentPage.tsx       # Shared layout for all 6 continent pages
│   └── CallbackHandler.tsx     # Netlify Identity OAuth callback handler
├── data/
│   └── recipes.ts              # All 18 recipes + 6 continent configs + search helpers
├── lib/
│   ├── auth.ts                 # getServerUser server function
│   ├── identity-context.tsx    # Client-side React auth context + IdentityProvider
│   └── saved-recipes.ts        # Server functions: getSavedRecipes, toggleSavedRecipe
├── middleware/
│   └── identity.ts             # TanStack Start auth middleware
└── routes/
    ├── __root.tsx              # Root: IdentityProvider, CallbackHandler, Nav, Footer
    ├── index.tsx               # Home: hero, search/filter, continents, featured recipes
    ├── africa.tsx              # Africa continent page (3 dishes)
    ├── asia.tsx                # Asia continent page (3 dishes)
    ├── europe.tsx              # Europe continent page (3 dishes)
    ├── north-america.tsx       # North America continent page (3 dishes)
    ├── south-america.tsx       # South America continent page (3 dishes)
    ├── oceania.tsx             # Oceania continent page (3 dishes)
    ├── about.tsx               # About page
    ├── contact.tsx             # Contact page with Netlify Form
    ├── login.tsx               # Login / signup / forgot password
    ├── saved-recipes.tsx       # Logged-in user's saved recipes dashboard
    └── recipe/
        └── $recipeId.tsx       # Dynamic recipe detail page
public/
└── contact-form.html           # Netlify Forms static skeleton (required)
```

## Key Patterns

### Recipe Data
All recipe data lives in `src/data/recipes.ts`. Each `Recipe` object contains full ingredients, instructions, YouTube video ID, shopping options, and related recipe IDs. Helper functions: `getRecipeById`, `getRecipesByContinent`, `searchRecipes`.

### File-Based Routing
Routes follow TanStack Router file conventions:
- `index.tsx` → `/`
- `africa.tsx` → `/africa`
- `north-america.tsx` → `/north-america`
- `recipe/$recipeId.tsx` → `/recipe/:recipeId`

### Authentication
- `IdentityProvider` wraps the entire app in `__root.tsx` via `IdentityContext`
- `useIdentity()` hook provides `{ user, ready, logout }` anywhere in the tree
- `CallbackHandler` handles OAuth and email confirmation URL hash tokens
- **Auth only works on deployed Netlify environments, NOT on localhost**
- `getServerUser` is the server-side user lookup using `@netlify/identity`'s `getUser()`

### Saved Recipes
- Stored in Netlify Blobs store named `saved-recipes`, keyed by `user-{userId}`
- `getSavedRecipes` (GET server function) — returns array of saved recipe IDs for current user
- `toggleSavedRecipe` (POST server function with `inputValidator`) — adds/removes recipe ID
- Called via TanStack Start server functions from client components

### Contact Form
The form at `/contact` submits to Netlify Forms via `fetch('/contact-form.html', ...)` with `application/x-www-form-urlencoded` encoding. The `public/contact-form.html` file must exist with matching field names for Netlify to detect the form at build time.

### Adding a New Continent Page
1. Add 3 recipes to `src/data/recipes.ts` with the correct `continentSlug`
2. Add the continent config to the `continents` array in `recipes.ts`
3. Create `src/routes/{slug}.tsx` following the pattern of existing continent files
4. Add the nav link to `src/components/Nav.tsx`

## Styling Conventions

- Tailwind CSS 4 — no `tailwind.config.js` needed, scanned automatically
- Color palette: `orange-600` (primary CTA), `red-600` (accent), `amber-50` (background), `stone-800` (body text)
- Custom animations: `.fade-in`, `.fade-in-delay-N` defined in `src/styles.css`
- Card hover: `.card-hover` class (translateY + shadow transition)
- All pages use warm food colours and rounded-2xl / rounded-3xl cards

## Development Commands

```bash
npm run dev      # Start Vite dev server (port 3000)
npm run build    # Production build
```

## Deployment Notes

- Build command: `vite build` (Netlify)
- Publish dir: `dist/client`
- Netlify Identity and Forms enabled via activation scripts
- Edge function catch-all may interfere with `/.netlify/identity` — add exclusion in `netlify.toml` if needed

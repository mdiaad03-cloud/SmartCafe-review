# Member 2 — Frontend Storefront, Setup, Menu & Cart (~25%)

## Branch Name
`feature/frontend-storefront`

## Included Files (58 files)
Everything inside `smartcafe-frontend/` for the base Vite/React setup, assets, layout, menu browsing, and shared cart:
- Config & setup: `package.json`, `package-lock.json`, `vite.config.js`, `index.html`, `vercel.json`, `.env.example`, `.gitignore`, `.oxlintrc.json`, `.vercelignore`, `public/`
- Core app & styles: `src/main.jsx`, `src/App.jsx`, `src/App.css`, `src/index.css`, `src/layouts/Layout.jsx`
- Assets: `src/assets/hero.png`, `react.svg`, `vite.svg`, and all 17 drink photos in `src/assets/drinks/`
- Pages & Components: `MenuPage`, `Navbar`, `Hero`, `Footer`, `MenuSection`, `MenuGrid`, `CategoryPills`, `ProductCard`, `CartPanel`, `CartBottomBar`, `CartRow`, `NamePopup`, `components/ui/` (`Badge`, `Button`, `Section`)
- Services, Hooks & Utils: `api.js`, `menuService.js`, `cartService.js`, `useTableMenu.js`, `drinks.js`, `drinkImages.js`, `pricing.js`

## How to Upload to `SmartCafe` (Your 25% Contribution)
1. Clone `https://github.com/mdiaad03-cloud/SmartCafe.git`
2. Create your branch: `git checkout -b feature/frontend-storefront`
3. Copy the `smartcafe-frontend/` folder from here into the root of `SmartCafe`.
4. Do NOT commit `.env`, `node_modules/`, or `dist/`.
5. Commit & push:
   ```bash
   git add smartcafe-frontend/
   git commit -m "feat(frontend): add React setup, storefront menu, shared cart, and assets"
   git push -u origin feature/frontend-storefront
   ```
6. Open a **Pull Request** into `main` on GitHub.

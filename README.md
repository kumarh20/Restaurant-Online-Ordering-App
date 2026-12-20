# Restaurant Online Ordering App (UnBeaten Taste)

A mobile-first Progressive Web Application (PWA) for online restaurant food ordering built with Angular 15 and PrimeNG 15. All data runs locally using mock JSON files, Angular services, and LocalStorage with no backend required.

## Features

- Home page with restaurant info, promo banner card, category chips, and featured menu items
- Menu page with debounced search (including clear button), category filtering, and combined search + category filtering
- Item detail modal built with PrimeNG dialog (bottom sheet on mobile, centered on tablet and desktop) with quantity stepper and line total
- Shopping cart persisted in LocalStorage with pastel item cards, quantity stepper (0 to 10), remove button, subtotal, 18% GST, and empty state
- Checkout page protected by a route guard when cart is empty, with Delivery/Pickup toggle, reactive form validations (trimmed checks, regex email/phone/pincode), dynamic address fields, Card/UPI selection, and live order review
- Order confirmation page showing order ID, customer details, delivery address (for delivery orders), item list, and totals
- Floating translucent pill bottom navigation with Home, Menu, and Cart tabs plus live item count badge
- PWA configuration with Web App Manifest, icons, and offline caching via Angular Service Worker in production builds

## Tech Stack

- Angular 15 (NgModule architecture, lazy-loaded feature modules)
- PrimeNG 15, PrimeIcons, PrimeFlex
- RxJS
- Angular PWA (`@angular/pwa`, `@angular/service-worker`)
- LocalStorage for cart and orders persistence

## Run Locally

```bash
npm install
ng serve
```

Open `http://localhost:4200` in your browser.

## Production Build

```bash
ng build --configuration production
```

The build output is generated inside `dist/restaurant-app`.

## Replacing Sample Data and Images

- Update restaurant info, categories, and menu items inside `src/assets/data/` (`restaurant.json`, `categories.json`, `menu-items.json`).
- Replace sample food images in `src/assets/images/foods/` keeping the same filenames referenced in the JSON files.
- Replace PWA icons in `src/assets/icons/` if needed.

## Links

- Live URL: https://restaurant-ordering-app-iota-woad.vercel.app/home
- GitHub URL: https://github.com/kumarh20/Restaurant-Online-Ordering-App

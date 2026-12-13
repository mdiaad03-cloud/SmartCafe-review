# Smart Cafe — Final Report

## 1. What Was Built Per Branch
- **`feature/setup`** (`4730158`): Initialized Vite + React (JavaScript) + `@tailwindcss/vite` (no PostCSS config), `react-router-dom`, `axios`. Configured `@theme` tokens and `.container` in `src/index.css`, Google Fonts (`Bricolage Grotesque`, `DM Sans`) in `index.html`, `.env` & `.env.example`, `src/services/api.js`, `src/components/ui/{Button,Badge,Section}.jsx`, `Footer`, `Layout` with `Outlet`, `NotFoundPage` (`*` outside `Layout`).
- **`feature/navbar-hero`** (`c95bf2c`): Built `Navbar`, `Hero`, `CategoryPills`, `ProductCard`, `MenuGrid`, `CartPanel`, `MenuPage` (with `src/data/drinks.js` fake preview), and `src/data/drinkImages.js` + `src/assets/drinks/`.
- **`feature/photo-fixes`** (`3795a74`): Standardized all `ProductCard` photos to `aspect-[4/5]` with `object-cover`, rounded corners, pastel overlay, and `z-20` badges on top of the photo; clipped rotated `Hero` drink photos cleanly inside the banner; added responsive `CartBottomBar` sticky bar + mobile bottom sheet.
- **`feature/qr-session`** (`497003c`): Added backend `CorsConfig.java` (`http://localhost:5173`) and `TableQueryController.java` (`GET /api/tables`). Added `SessionContext` (`localStorage`), `NamePopup`, `menuService.js`, `tableService.js`, `cartService.js`, `/table/:qrToken` QR session start, real shared cart grouped by `addedBy` with 12% service, 3s polling with `AbortController` + `clearInterval` cleanup, `useSearchParams` (`category` & `search`, `replace: true`), `VITE_PUBLIC_URL`, and `/dashboard/qr` (`QrCodesPage` with `qrcode.react` + PNG download + Print).
- **`feature/orders`** (`efb564a`): Added `orderService.js`, `OrderTracker.jsx`, `OrderPage.jsx` (`/order/:orderId`) with 3s status polling, and wired `"Send order to the bar →"` in `MenuPage.jsx`.
- **`feature/dashboard`** (`cc88130`, `73a3fc4`): Added `DashboardOrders.jsx` and `DashboardPage.jsx` (`/dashboard`) with newest-first orders, status buttons, paid/unpaid badges, active tables, and 5s polling.
- **`feature/booking`**: Added backend `BookingService.java`, `BookingServiceImpl.java`, `BookingController.java` (`/api/bookings`), and frontend `bookingService.js` + `BookingPage.jsx` (`/booking`) + `DashboardPage` bookings section.
- **`feature/payment-mock`** (`c5127d5`): Added `paymentStatus` (default `"UNPAID"`) and `paymentMethod` to `Order.java`, added `OrderPaymentController.java` (`POST /api/orders/{orderId}/pay?method=`), and added `PaymentMock.jsx` (`InstaPay`, `Vodafone Cash`, `Card`, `Apple Pay`) to `OrderPage.jsx`.
- **`feature/polish`**: Added Vitest + React Testing Library tests (`SmartCafe.test.jsx`), backend unit/integration tests (`BookingServiceImplTest.java`, `BookingAndPaymentIntegrationTest.java`), `smartcafe-frontend/README.md`, and `FINAL-REPORT.md`.

---

## 2. Tests Written & Run

### Backend Tests (Maven Surefire — 21/21 Passed)
Command:
```powershell
.\mvnw.cmd test "-Dtest=TableSessionServiceImpTest,CartItemServiceImplTest,OrderServiceImplTest,OrderServiceCafeMethodsTest,BookingServiceImplTest,SmartCafeFlowIntegrationTest,OrderEndpointsIntegrationTest,BookingAndPaymentIntegrationTest"
```
- `TableSessionServiceImpTest.java` (4/4 pass): `startSession_createsNewActiveSession_whenNoneExists`, `startSession_returnsExistingSession_whenAlreadyActive`, `getActiveSession_throws_whenNotFound`, `endSession_setsEndedAndTableAvailable`.
- `CartItemServiceImplTest.java` (4/4 pass): `addCartItem_savesItem_whenSessionIsActive`, `addCartItem_rejectsEndedSession`, `getCart_returnsSessionItems`, `removeItem_deletesById`.
- `OrderServiceImplTest.java` (3/3 pass): `createOrder_createsOrderAndItemsAndClearsCart`, `createOrder_throws_whenCartIsEmpty`, `createOrder_throws_whenNoActiveSession`.
- `OrderServiceCafeMethodsTest.java` (4/4 pass): `getAllOrders_returnsAllOrders`, `getOrderItems_returnsItemsForOrder`, `updateOrderStatus_updatesToPreparing`, `updateOrderStatus_throws_whenInvalidStatus`.
- `BookingServiceImplTest.java` (3/3 pass): `createBooking_setsTableAndConfirmedStatus`, `cancelBooking_setsCancelledStatus`, `getAvailableTables_excludesBusyAndSmallTables`.
- `SmartCafeFlowIntegrationTest.java` (1/1 pass): H2 E2E `POST /api/session/start` → `POST /api/cart/add` → `GET /api/cart` → `POST /api/orders/create` → `GET /api/cart` empty.
- `OrderEndpointsIntegrationTest.java` (1/1 pass): H2 E2E `GET /api/orders`, `GET /api/orders/{id}/items`, `PUT /api/orders/{id}/status?status=PREPARING`.
- `BookingAndPaymentIntegrationTest.java` (1/1 pass): H2 E2E `GET /api/tables`, `POST /api/bookings/create/{tableId}`, `PUT /api/bookings/{id}/cancel`, `POST /api/orders/{orderId}/pay?method=InstaPay`.

### Frontend Tests (Vitest + React Testing Library — 8/8 Passed)
Command: `npm test` (`src/test/SmartCafe.test.jsx`)
1. `ProductCard renders drink info, badge, and calls onAddToCart` — **PASS**
2. `CartPanel calculates subtotal, 12% service, total, and empty state` — **PASS**
3. `MenuPage shows loading, error, and not-found status states` — **PASS**
4. `MenuPage updates category filter in URL and resolves QR flow` — **PASS**
5. `BookingPage searches free tables and confirms a booking` — **PASS**
6. `PaymentMock selects method, calls onPay, and renders PAID state` — **PASS**
7. `DashboardOrders renders newest first and triggers status updates` — **PASS**
8. `QR code encodes and decodes back to the table URL` (`qrcode` + `jsqr`) — **PASS**

---

## 3. Build, Lint & End-to-End Verification
- **Vite Build (`npm run build`)**: Passed (`✓ built in 199ms`).
- **Oxlint (`npm run lint`)**: **0 errors** (4 warnings: `SessionContext.jsx` `only-export-components`, `BookingPage.jsx` `Date` in render, `MenuPage.jsx` `useEffect` exhaustive-deps).
- **Live E2E Run (`http://localhost:5173` + `http://localhost:8080`)**:
  - Opened `/table/54044a49-30ad-4d5e-8625-378583ae62a3` at `1440x900`: `Table 4 · Live` and real menu loaded.
  - Added `Iced Spanish Latte` via `NamePopup` (`"Mohamed"`) and `Karkadeh Berry Cooler` (total `168 EGP` with 12% service).
  - Verified `375x812` phone layout: zero horizontal overflow (`360px <= 375px`), sticky bottom cart bar visible (`2 items · Table 4 · 168 EGP`).
  - Sent order → `/order/1` (`PENDING`, `150 EGP`) → paid with `InstaPay` → `PAID` confirmation.
  - Opened `/dashboard` → saw `Order #1 · Table 4` (`PAID`), clicked `PREPARING` → status updated to `PREPARING`.
  - Opened `/booking` → `Find free tables` → booked `Table 4` for `"Omar"` → `Table booked for Omar.` (`CONFIRMED`).
  - Browser console errors: **0**.

---

## 4. Skills Used & Decisions Made
- **Skills Used**: `frontend-design`, `vercel-react-best-practices`, `verification-before-completion`.
- **Decisions**:
  - Added `TableQueryController.java` (`GET /api/tables`) as a separate controller so `TableController.java` stayed untouched.
  - Added `OrderPaymentController.java` (`POST /api/orders/{orderId}/pay`) as a separate controller so `OrderController.java` stayed untouched.
  - Left `OrderServiceImpl.updateOrderStatus` untouched (`PENDING | PREPARING | READY`); `DELIVERED` button in `DashboardOrders` is wired but the backend currently only accepts `PENDING`, `PREPARING`, and `READY`.
  - Kept frontend in `smartcafe-frontend/` (existing folder name) on feature branches without touching `main`.
  - In the browser E2E run, `"Mohamed"` added both drinks because the browser sandbox blocks direct `localStorage` scripting and there is no UI button to switch `smartcafe_name` once saved; multi-person grouping (`Mohamed` + `Sara`) is verified in `CartPanel` Vitest tests.

---

## 5. Photo Sources
- `iced-spanish-latte.jpg`, `v60-ethiopian-guji.jpg`, `karkadeh-berry-cooler.jpg`: **generated**
- `iced-matcha-latte.jpg`: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iced_Hojicha_Latte_and_Iced_Matcha_Latte_-_Rawlab_Juice_%26_Tea_2025-07-12.jpg)
- `fresh-mango-cooler.jpg`: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Coffee_and_mango_lassi_at_restaurant_South_Asian_Street_Food.jpg)
- `iced-americano.jpg`: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_glass_of_Ipoh_iced_white_coffee.jpg)
- `default-drink.jpg`: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CafeMia.jpg)

---

## 6. Exact Commands & URLs to Run
### Backend
```powershell
cd Z:\Downloads\smartcafe\smartcafe
.\mvnw.cmd spring-boot:run
```
Backend URL: `http://localhost:8080`

### Frontend
```powershell
cd Z:\Downloads\smartcafe\smartcafe-frontend
npm run dev
```
- Menu / Home: `http://localhost:5173/`
- Table QR Link: `http://localhost:5173/table/<qrToken>`
- Cafe Dashboard: `http://localhost:5173/dashboard`
- Printable QR Codes: `http://localhost:5173/dashboard/qr`
- Table Booking: `http://localhost:5173/booking`

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SessionProvider } from "./context/SessionContext";
import Layout from "./layouts/Layout";
import MenuPage from "./pages/MenuPage";
import OrderPage from "./pages/OrderPage";
import DashboardPage from "./pages/DashboardPage";
import BookingPage from "./pages/BookingPage";
import QrCodesPage from "./pages/QrCodesPage";
import NotFoundPage from "./pages/NotFoundPage";
// Root router defining the main layout routes and fallback 404 route.
function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<MenuPage />} />
            <Route path="/table/:qrToken" element={<MenuPage />} />
            <Route path="/order/:orderId" element={<OrderPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/qr" element={<QrCodesPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
}
export default App;

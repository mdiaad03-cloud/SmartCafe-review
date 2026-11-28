import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import MenuPage from "./pages/MenuPage";
import OrderPage from "./pages/OrderPage";
import DashboardPage from "./pages/DashboardPage";
import BookingPage from "./pages/BookingPage";
import QrCodesPage from "./pages/QrCodesPage";
import NotFoundPage from "./pages/NotFoundPage";
const STORAGE_KEY = "smartcafe_session";
const NAME_KEY = "smartcafe_name";
function readStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function App() {
  const [session, setSession] = useState(() => readStoredSession());
  const [customerName, setCustomerName] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  function handleSaveSession(nextSession) {
    setSession(nextSession);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
  }
  function handleSaveCustomerName(name) {
    const trimmed = name.trim();
    setCustomerName(trimmed);
    localStorage.setItem(NAME_KEY, trimmed);
  }
  const tableNumber = session ? session.tableNumber : null;
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout tableNumber={tableNumber} cartCount={cartCount} />}>
          <Route
            path="/"
            element={
              <MenuPage
                session={session}
                onSaveSession={handleSaveSession}
                customerName={customerName}
                onSaveCustomerName={handleSaveCustomerName}
                onCartCountChange={setCartCount}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            }
          />
          <Route
            path="/table/:qrToken"
            element={
              <MenuPage
                session={session}
                onSaveSession={handleSaveSession}
                customerName={customerName}
                onSaveCustomerName={handleSaveCustomerName}
                onCartCountChange={setCartCount}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            }
          />
          <Route path="/order/:orderId" element={<OrderPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/qr" element={<QrCodesPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;

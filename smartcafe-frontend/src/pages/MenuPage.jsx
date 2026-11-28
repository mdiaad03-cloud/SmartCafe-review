import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Hero from "../components/Hero/Hero";
import CategoryPills from "../components/CategoryPills/CategoryPills";
import MenuGrid from "../components/MenuGrid/MenuGrid";
import CartPanel from "../components/CartPanel/CartPanel";
import CartBottomBar from "../components/CartBottomBar/CartBottomBar";
import NamePopup from "../components/NamePopup/NamePopup";
import Section from "../components/ui/Section";
import { getCategories, getMenuItems } from "../services/menuService";
import { getTableByToken, startSession } from "../services/tableService";
import { addToCart, getCart, removeFromCart } from "../services/cartService";
import { createOrder } from "../services/orderService";
import { useSession } from "../context/SessionContext";
import { getDrinkImage } from "../data/drinkImages";
// Main menu page handling QR table session start, live shared cart, and filtering.
function MenuPage() {
  const { qrToken } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { sessionId, tableId, tableNumber, customerName, saveSession, setCustomerName, setCartCount } = useSession();
  const [status, setStatus] = useState("loading");
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingItem, setPendingItem] = useState(null);
  const [namePopupOpen, setNamePopupOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const activeCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";
  useEffect(() => {
    const controller = new AbortController();
    // Loads menu, categories, and starts the table session when qrToken is present.
    async function loadInitialData() {
      setStatus("loading");
      try {
        const [cats, items] = await Promise.all([
          getCategories(controller.signal),
          getMenuItems(controller.signal),
        ]);
        setCategories(cats);
        setMenuItems(items);
        if (qrToken) {
          const table = await getTableByToken(qrToken, controller.signal);
          const session = await startSession(table.id, controller.signal);
          saveSession({
            sessionId: session.id,
            tableId: table.id,
            tableNumber: table.number,
            qrToken: table.qrToken,
          });
          const cart = await getCart(session.id, controller.signal);
          setCartItems(cart);
          setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
        } else if (sessionId) {
          const cart = await getCart(sessionId, controller.signal);
          setCartItems(cart);
          setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
        }
        setStatus("success");
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") {
          return;
        }
        if (err.response && err.response.status === 404) {
          setStatus("not-found");
          return;
        }
        setErrorMessage("Could not load menu or table session.");
        setStatus("error");
      }
    }
    loadInitialData();
    return () => controller.abort();
  }, [qrToken]);
  useEffect(() => {
    if (!sessionId) {
      return;
    }
    let active = true;
    const controller = new AbortController();
    // Polls the shared cart every 3 seconds so everyone at the table stays synced.
    const interval = setInterval(async () => {
      try {
        const cart = await getCart(sessionId, controller.signal);
        if (active) {
          setCartItems(cart);
          setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
        }
      } catch {
        // Ignore polling errors to keep UI responsive.
      }
    }, 3000);
    return () => {
      active = false;
      controller.abort();
      clearInterval(interval);
    };
  }, [sessionId]);
  // Updates the active category in the URL query string.
  function handleSelectCategory(categoryName) {
    const next = new URLSearchParams(searchParams);
    if (categoryName === "All") {
      next.delete("category");
    } else {
      next.set("category", categoryName);
    }
    setSearchParams(next, { replace: true });
  }
  // Updates the search term in the URL query string.
  function handleSearchChange(value) {
    const next = new URLSearchParams(searchParams);
    if (!value.trim()) {
      next.delete("search");
    } else {
      next.set("search", value);
    }
    setSearchParams(next, { replace: true });
  }
  // Adds a drink to the shared cart or prompts for the customer's name first.
  async function handleAddToCart(item, explicitName) {
    if (!sessionId) {
      setErrorMessage("Scan a table QR code first to start a shared cart.");
      return;
    }
    const nameToUse = explicitName || customerName;
    if (!nameToUse) {
      setPendingItem(item);
      setNamePopupOpen(true);
      return;
    }
    try {
      await addToCart(sessionId, item.id, 1, "", nameToUse);
      const cart = await getCart(sessionId);
      setCartItems(cart);
      setCartCount(cart.reduce((sum, c) => sum + c.quantity, 0));
    } catch {
      setErrorMessage("Could not add item to cart.");
    }
  }
  // Saves the customer's name and adds the pending drink.
  function handleSaveName(name) {
    setCustomerName(name);
    setNamePopupOpen(false);
    if (pendingItem) {
      const itemToAdd = pendingItem;
      setPendingItem(null);
      handleAddToCart(itemToAdd, name);
    }
  }
  // Removes an item from the shared cart.
  async function handleRemoveItem(itemId) {
    try {
      await removeFromCart(itemId);
      const cart = await getCart(sessionId);
      setCartItems(cart);
      setCartCount(cart.reduce((sum, c) => sum + c.quantity, 0));
    } catch {
      setErrorMessage("Could not remove item.");
    }
  }
  // Sends the shared cart as an order to the bar and opens tracking.
  async function handleSendOrder() {
    if (!tableId || cartItems.length === 0) {
      return;
    }
    setSending(true);
    try {
      const order = await createOrder(tableId);
      setCartItems([]);
      setCartCount(0);
      navigate(`/order/${order.id}`);
    } catch {
      setErrorMessage("Could not send order.");
    } finally {
      setSending(false);
    }
  }
  if (status === "loading") {
    return <div className="container py-16 text-sm text-muted">Loading menu...</div>;
  }
  if (status === "not-found") {
    return <div className="container py-16 text-sm text-coral">Table QR code not found.</div>;
  }
  if (status === "error") {
    return <div className="container py-16 text-sm text-coral">{errorMessage}</div>;
  }
  const filteredDrinks = menuItems.filter((drink) => {
    const matchesCategory = activeCategory === "All" || drink.category?.name === activeCategory;
    const matchesSearch = !searchQuery.trim() || drink.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  return (
    <div className="pb-24 lg:pb-0">
      <Hero
        leftDrinkImage={getDrinkImage("V60 · Ethiopian Guji")}
        rightDrinkImage={getDrinkImage("Karkadeh Berry Cooler")}
      />
      <div className="container grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
        <Section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <CategoryPills
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search drinks..."
              aria-label="Search drinks"
              className="rounded-full bg-white border border-line px-4 py-2 text-xs text-ink outline-none focus:border-ink sm:w-48"
            />
          </div>
          {errorMessage && (
            <p className="text-xs text-coral mb-4">{errorMessage}</p>
          )}
          <MenuGrid menuItems={filteredDrinks} onAddToCart={handleAddToCart} />
        </Section>
        <Section className="hidden lg:block">
          <CartPanel
            tableNumber={tableNumber}
            cartItems={cartItems}
            onSendOrder={handleSendOrder}
            onRemoveItem={handleRemoveItem}
            sending={sending}
          />
        </Section>
      </div>
      <CartBottomBar
        tableNumber={tableNumber}
        cartItems={cartItems}
        onSendOrder={handleSendOrder}
        onRemoveItem={handleRemoveItem}
      />
      <NamePopup
        isOpen={namePopupOpen}
        onSave={handleSaveName}
        onClose={() => setNamePopupOpen(false)}
      />
    </div>
  );
}
export default MenuPage;

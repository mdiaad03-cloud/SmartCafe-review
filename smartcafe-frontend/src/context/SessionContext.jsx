import { createContext, useContext, useState } from "react";
const SessionContext = createContext(null);
const STORAGE_KEY = "smartcafe_session";
const NAME_KEY = "smartcafe_name";
// Reads saved session details from localStorage safely.
function readStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
// Provides table session, customer name, and cart count across pages.
export function SessionProvider({ children }) {
  const stored = readStoredSession();
  const [sessionId, setSessionId] = useState(stored?.sessionId || null);
  const [tableId, setTableId] = useState(stored?.tableId || null);
  const [tableNumber, setTableNumber] = useState(stored?.tableNumber || null);
  const [qrToken, setQrToken] = useState(stored?.qrToken || null);
  const [customerName, setCustomerNameState] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [cartCount, setCartCount] = useState(0);
  // Saves active table session details in state and localStorage.
  function saveSession(next) {
    setSessionId(next.sessionId);
    setTableId(next.tableId);
    setTableNumber(next.tableNumber);
    setQrToken(next.qrToken);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  // Saves customer name in state and localStorage.
  function setCustomerName(name) {
    const trimmed = name.trim();
    setCustomerNameState(trimmed);
    localStorage.setItem(NAME_KEY, trimmed);
  }
  return (
    <SessionContext.Provider
      value={{
        sessionId,
        tableId,
        tableNumber,
        qrToken,
        customerName,
        cartCount,
        setCartCount,
        saveSession,
        setCustomerName,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}
// Hook to access the current table session context.
export function useSession() {
  return useContext(SessionContext);
}

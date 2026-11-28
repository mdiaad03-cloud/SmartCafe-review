import Button from "../ui/Button";
import { getDrinkImage } from "../../data/drinkImages";
const AVATAR_COLORS = [
  "bg-coral text-white",
  "bg-indigo-500 text-white",
  "bg-emerald-600 text-white",
  "bg-amber-500 text-white",
];
// Shared table cart card shown on the right side on desktop and inside the mobile sheet.
function CartPanel({ tableNumber, cartItems = [], onSendOrder, onRemoveItem, sending = false }) {
  const grouped = {};
  for (const item of cartItems) {
    const person = item.addedBy || "Guest";
    if (!grouped[person]) {
      grouped[person] = [];
    }
    grouped[person].push(item);
  }
  const people = Object.keys(grouped);
  const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.menuItem.price, 0);
  const service = Math.round(subtotal * 0.12);
  const total = subtotal + service;
  return (
    <aside className="rounded-[28px] bg-white border border-line p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-lg font-extrabold text-ink">
            {tableNumber ? `Table ${tableNumber} cart` : "Table cart"}
          </h3>
          <span className="w-2 h-2 rounded-full bg-live" />
        </div>
        <div className="flex items-center -space-x-1.5">
          {people.map((person, idx) => (
            <span key={person} className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ring-2 ring-white ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
              {person.charAt(0).toUpperCase()}
            </span>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted mb-5">
        {people.length > 0 ? `${people.length} people adding from their phones · updates live` : "Nothing yet. Tap + on a drink."}
      </p>
      {cartItems.length === 0 ? (
        <div className="py-8 text-center text-sm text-muted border-t border-dashed border-line">
          Nothing yet. Tap + on a drink.
        </div>
      ) : (
        <div className="space-y-4">
          {people.map((person, idx) => {
            const items = grouped[person];
            const personTotal = items.reduce((sum, item) => sum + item.quantity * item.menuItem.price, 0);
            return (
              <div key={person} className="pt-3 border-t border-dashed border-line">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                      {person.charAt(0).toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-ink">{person}</span>
                  </div>
                  <span className="text-xs font-semibold text-muted">{personTotal} EGP</span>
                </div>
                <div className="space-y-2.5">
                  {items.map((item) => {
                    const photo = item.menuItem.image || getDrinkImage(item.menuItem.name);
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={photo} alt={item.menuItem.name} className="w-9 h-9 rounded-lg object-cover bg-cream shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink truncate">{item.menuItem.name}</p>
                            {item.note && (
                              <p className="text-[11px] text-muted truncate">{item.note}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-xs">
                          <span className="text-muted">x{item.quantity}</span>
                          <span className="font-bold text-ink">{item.quantity * item.menuItem.price}</span>
                          {onRemoveItem && (
                            <button type="button" onClick={() => onRemoveItem(item.id)} aria-label={`Remove ${item.menuItem.name}`} className="text-muted hover:text-coral text-xs px-1 cursor-pointer">
                              ✕
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <div className="pt-3 border-t border-line space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Service 12%</span>
              <span>{service} EGP</span>
            </div>
            <div className="flex items-center justify-between font-display text-base font-extrabold text-ink">
              <span>Total</span>
              <span>{total} EGP</span>
            </div>
          </div>
          <Button variant="primary" onClick={onSendOrder} disabled={sending} className="w-full mt-2 disabled:opacity-60">
            {sending ? "Sending..." : "Send order to the bar →"}
          </Button>
        </div>
      )}
    </aside>
  );
}
export default CartPanel;

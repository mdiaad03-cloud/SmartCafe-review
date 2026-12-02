import { resolveDrinkImage } from "../../data/drinkImages";
import { calculateCartTotals } from "../../utils/pricing";
const STEPS = ["PENDING", "PREPARING", "READY", "DELIVERED"];
function OrderTracker({ order, items = [] }) {
  const currentIndex = STEPS.indexOf(order.status);
  const { subtotal, service } = calculateCartTotals(items);
  return (
    <div className="rounded-[28px] bg-white border border-line p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-coral mb-1">Order #{order.id}</p>
          <h2 className="font-display text-2xl font-extrabold text-ink">
            {order.status === "READY" ? "Your drinks are ready!" : "Sent to the bar"}
          </h2>
        </div>
        <span className="rounded-full bg-ink text-white text-xs font-semibold px-4 py-2">
          {order.status}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {STEPS.map((step, idx) => {
          const active = idx <= currentIndex;
          return (
            <div key={step} className={`rounded-2xl p-3 border text-center ${active ? "bg-brand/20 border-brand text-ink" : "bg-cream border-line text-muted"}`}>
              <p className="text-xs font-bold">{step}</p>
            </div>
          );
        })}
      </div>
      <div className="space-y-3 border-t border-dashed border-line pt-4 mb-6">
        {items.map((item) => {
          const itemName = item.menuItem ? item.menuItem.name : "";
          const photo = resolveDrinkImage(item.menuItem);
          return (
            <div key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={photo} alt={itemName} className="w-10 h-10 rounded-xl object-cover bg-cream" />
                <div>
                  <p className="text-sm font-semibold text-ink">{itemName}</p>
                  <p className="text-xs text-muted">x{item.quantity} · {item.unitPrice} EGP</p>
                </div>
              </div>
              <span className="text-sm font-bold text-ink">{item.quantity * item.unitPrice} EGP</span>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line pt-4 space-y-1.5">
        {items.length > 0 && (
          <>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Subtotal</span>
              <span>{subtotal} EGP</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Service 12%</span>
              <span>{service} EGP</span>
            </div>
          </>
        )}
        <div className="flex items-center justify-between font-display text-lg font-extrabold text-ink">
          <span>Total</span>
          <span>{order.total} EGP</span>
        </div>
      </div>
    </div>
  );
}
export default OrderTracker;

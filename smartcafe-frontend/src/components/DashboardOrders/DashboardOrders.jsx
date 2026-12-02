import Badge from "../ui/Badge";
const STATUS_FLOW = ["PENDING", "PREPARING", "READY", "DELIVERED"];
function DashboardOrders({ orders = [], orderItemsMap = {}, onUpdateStatus }) {
  const sorted = [...orders].sort((a, b) => b.id - a.id);
  if (sorted.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-line p-8 text-center text-sm text-muted">
        No orders yet.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {sorted.map((order) => {
        const items = orderItemsMap[order.id] || [];
        let tableNum = "-";
        if (order.tableSession && order.tableSession.cafeTable) {
          const t = order.tableSession.cafeTable;
          tableNum = t.number > 0 ? t.number : t.id;
        }
        const paid = order.paymentStatus === "PAID";
        return (
          <div key={order.id} className="rounded-[24px] bg-white border border-line p-5 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-coral">
                    Order #{order.id} · Table {tableNum}
                  </span>
                  <p className="font-display text-lg font-extrabold text-ink">{order.total} EGP</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={paid ? "dark" : "light"}>
                    {order.paymentStatus || "UNPAID"}
                  </Badge>
                  <Badge variant="dark">{order.status}</Badge>
                </div>
              </div>
              <ul className="space-y-1.5 border-t border-dashed border-line pt-3 text-xs text-ink">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between">
                    <span>{item.menuItem ? item.menuItem.name : ""} × {item.quantity}</span>
                    <span className="text-muted">{item.unitPrice * item.quantity} EGP</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
              {STATUS_FLOW.map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => onUpdateStatus(order.id, step)}
                  disabled={order.status === step}
                  className={`rounded-full min-h-[44px] text-[11px] font-semibold px-3.5 py-2 border cursor-pointer transition ${order.status === step ? "bg-ink text-white border-ink" : "bg-cream text-ink border-line hover:border-ink/40"}`}
                >
                  {step}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default DashboardOrders;

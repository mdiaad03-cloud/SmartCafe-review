import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardOrders from "../components/DashboardOrders/DashboardOrders";
import Section from "../components/ui/Section";
import Badge from "../components/ui/Badge";
import { getOrderItems, getOrders, updateOrderStatus } from "../services/orderService";
import { getTables } from "../services/tableService";
import { getBookings } from "../services/bookingService";
// Cafe staff dashboard showing orders, active tables, and bookings with 5s polling.
function DashboardPage() {
  const [status, setStatus] = useState("loading");
  const [orders, setOrders] = useState([]);
  const [orderItemsMap, setOrderItemsMap] = useState({});
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  // Fetches orders, their items, cafe tables, and bookings.
  async function fetchDashboardData(signal) {
    const [ordersData, tablesData, bookingsData] = await Promise.all([
      getOrders(signal),
      getTables(signal),
      getBookings(signal),
    ]);
    const itemsPairs = await Promise.all(
      ordersData.map(async (order) => {
        const items = await getOrderItems(order.id, signal);
        return [order.id, items];
      })
    );
    const itemsMap = {};
    for (const [id, items] of itemsPairs) {
      itemsMap[id] = items;
    }
    setOrders(ordersData);
    setOrderItemsMap(itemsMap);
    setTables(tablesData);
    setBookings(bookingsData);
  }
  useEffect(() => {
    const controller = new AbortController();
    // Initial load of dashboard data.
    async function load() {
      try {
        await fetchDashboardData(controller.signal);
        setStatus("success");
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") {
          return;
        }
        setErrorMessage("Could not load dashboard data.");
        setStatus("error");
      }
    }
    load();
    return () => controller.abort();
  }, []);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    // Polls orders and tables every 5 seconds.
    const interval = setInterval(async () => {
      try {
        if (active) {
          await fetchDashboardData(controller.signal);
        }
      } catch {
        // Ignore background polling errors.
      }
    }, 5000);
    return () => {
      active = false;
      controller.abort();
      clearInterval(interval);
    };
  }, []);
  // Moves an order to a new status.
  async function handleUpdateStatus(orderId, nextStatus) {
    try {
      const updated = await updateOrderStatus(orderId, nextStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch {
      setErrorMessage("Could not update order status.");
    }
  }
  if (status === "loading") {
    return <div className="container py-16 text-sm text-muted">Loading dashboard...</div>;
  }
  if (status === "error") {
    return <div className="container py-16 text-sm text-coral">{errorMessage}</div>;
  }
  const activeTables = tables.filter((t) => t.status === "OCCUPIED");
  return (
    <div className="container py-8 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">Cafe Dashboard</h1>
          <p className="text-sm text-muted">Live orders, active tables, and table QR codes.</p>
        </div>
        <Link to="/dashboard/qr" className="rounded-full bg-ink text-white text-xs font-semibold px-4 py-2.5">
          Table QR Codes →
        </Link>
      </div>
      {errorMessage && <p className="text-xs text-coral">{errorMessage}</p>}
      <Section title="Orders">
        <DashboardOrders
          orders={orders}
          orderItemsMap={orderItemsMap}
          onUpdateStatus={handleUpdateStatus}
        />
      </Section>
      <Section title={`Active tables (${activeTables.length})`}>
        {tables.length === 0 ? (
          <div className="rounded-3xl bg-white border border-line p-6 text-sm text-muted">
            No tables found.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {tables.map((table) => (
              <div key={table.id} className="rounded-2xl bg-white border border-line p-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-bold text-ink">Table {table.number}</p>
                  <p className="text-xs text-muted">{table.seats} seats</p>
                </div>
                <Badge variant={table.status === "OCCUPIED" ? "dark" : "light"}>
                  {table.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Section>
      <Section title={`Bookings (${bookings.length})`}>
        {bookings.length === 0 ? (
          <div className="rounded-3xl bg-white border border-line p-6 text-sm text-muted">
            No bookings yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl bg-white border border-line p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {booking.customerName} · Table {booking.cafeTable?.number || "-"}
                  </p>
                  <p className="text-xs text-muted">
                    {booking.bookingDate} · {booking.startTime}–{booking.endTime} · {booking.partySize} people
                  </p>
                </div>
                <Badge variant={booking.status === "CONFIRMED" ? "dark" : "light"}>
                  {booking.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
export default DashboardPage;

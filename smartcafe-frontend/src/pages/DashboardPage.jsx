import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardOrders from "../components/DashboardOrders/DashboardOrders";
import DashboardTables from "../components/DashboardTables/DashboardTables";
import BookingList from "../components/BookingList/BookingList";
import Section from "../components/ui/Section";
import { getOrderItems, getOrders, updateOrderStatus } from "../services/orderService";
import { getTables } from "../services/tableService";
import { getBookings } from "../services/bookingService";
function DashboardPage() {
  const [status, setStatus] = useState("loading");
  const [orders, setOrders] = useState([]);
  const [orderItemsMap, setOrderItemsMap] = useState({});
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  async function fetchDashboardData() {
    const ordersData = await getOrders();
    const tablesData = await getTables();
    const bookingsData = await getBookings();
    const itemsMap = {};
    for (const order of ordersData) {
      itemsMap[order.id] = await getOrderItems(order.id);
    }
    setOrders(ordersData);
    setOrderItemsMap(itemsMap);
    setTables(tablesData);
    setBookings(bookingsData);
  }
  useEffect(() => {
    async function load() {
      try {
        await fetchDashboardData();
        setStatus("success");
      } catch {
        setErrorMessage("Could not load dashboard data.");
        setStatus("error");
      }
    }
    load();
  }, []);
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        await fetchDashboardData();
      } catch {
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  async function handleUpdateStatus(orderId, nextStatus) {
    try {
      const updated = await updateOrderStatus(orderId, nextStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch {
      setErrorMessage("Could not update order status.");
    }
  }
  if (status === "loading") {
    return <div className="w-full px-4 sm:px-6 lg:px-8 py-16 text-sm text-muted">Loading dashboard...</div>;
  }
  if (status === "error") {
    return <div className="w-full px-4 sm:px-6 lg:px-8 py-16 text-sm text-coral">{errorMessage}</div>;
  }
  const activeTables = tables.filter((t) => t.status === "OCCUPIED");
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">Cafe Dashboard</h1>
          <p className="text-sm text-muted">Live orders, active tables, and table QR codes.</p>
        </div>
        <Link to="/dashboard/qr" className="inline-flex items-center min-h-[44px] rounded-full bg-ink text-white text-xs font-semibold px-4">
          Table QR Codes →
        </Link>
      </div>
      {errorMessage && <p className="text-xs text-coral">{errorMessage}</p>}
      <Section title="Orders">
        <DashboardOrders orders={orders} orderItemsMap={orderItemsMap} onUpdateStatus={handleUpdateStatus} />
      </Section>
      <Section title={`Active tables (${activeTables.length})`}>
        <DashboardTables tables={tables} />
      </Section>
      <Section title={`Bookings (${bookings.length})`}>
        <BookingList bookings={bookings} />
      </Section>
    </div>
  );
}
export default DashboardPage;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import OrderTracker from "../components/OrderTracker/OrderTracker";
import PaymentMock from "../components/PaymentMock/PaymentMock";
import Section from "../components/ui/Section";
import { getOrderItems, getOrders, payOrder } from "../services/orderService";
// Order tracking page that polls the backend for live status updates.
function OrderPage() {
  const { orderId } = useParams();
  const [status, setStatus] = useState("loading");
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    // Loads the order and its items.
    async function loadOrder() {
      try {
        const [allOrders, orderItems] = await Promise.all([
          getOrders(controller.signal),
          getOrderItems(orderId, controller.signal),
        ]);
        const found = allOrders.find((o) => String(o.id) === String(orderId));
        if (!found) {
          setStatus("not-found");
          return;
        }
        setOrder(found);
        setItems(orderItems);
        setStatus("success");
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") {
          return;
        }
        setErrorMessage("Could not load order details.");
        setStatus("error");
      }
    }
    loadOrder();
    return () => controller.abort();
  }, [orderId]);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    // Polls order status every 3 seconds.
    const interval = setInterval(async () => {
      try {
        const allOrders = await getOrders(controller.signal);
        const found = allOrders.find((o) => String(o.id) === String(orderId));
        if (active && found) {
          setOrder(found);
        }
      } catch {
        // Ignore polling errors.
      }
    }, 3000);
    return () => {
      active = false;
      controller.abort();
      clearInterval(interval);
    };
  }, [orderId]);
  // Marks the order as paid using the selected mock payment method.
  async function handlePay(method) {
    const updated = await payOrder(order.id, method);
    setOrder(updated);
  }
  if (status === "loading") {
    return <div className="container py-16 text-sm text-muted">Loading order...</div>;
  }
  if (status === "not-found") {
    return <div className="container py-16 text-sm text-coral">Order not found.</div>;
  }
  if (status === "error") {
    return <div className="container py-16 text-sm text-coral">{errorMessage}</div>;
  }
  return (
    <div className="container py-8 max-w-2xl">
      <div className="mb-4">
        <Link to="/" className="text-xs font-semibold text-muted hover:text-ink">
          ← Back to menu
        </Link>
      </div>
      <Section>
        <OrderTracker order={order} items={items} />
        <PaymentMock order={order} onPay={handlePay} />
      </Section>
    </div>
  );
}
export default OrderPage;

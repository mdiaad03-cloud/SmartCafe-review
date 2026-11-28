import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import OrderTracker from "../components/OrderTracker/OrderTracker";
import PaymentMock from "../components/PaymentMock/PaymentMock";
import Section from "../components/ui/Section";
import { getOrderItems, getOrders, payOrder } from "../services/orderService";
function OrderPage() {
  const { orderId } = useParams();
  const [status, setStatus] = useState("loading");
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    async function loadOrder() {
      try {
        const allOrders = await getOrders();
        const orderItems = await getOrderItems(orderId);
        const found = allOrders.find((o) => String(o.id) === String(orderId));
        if (!found) {
          setStatus("not-found");
          return;
        }
        setOrder(found);
        setItems(orderItems);
        setStatus("success");
      } catch {
        setErrorMessage("Could not load order details.");
        setStatus("error");
      }
    }
    loadOrder();
  }, [orderId]);
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const allOrders = await getOrders();
        const found = allOrders.find((o) => String(o.id) === String(orderId));
        if (found) {
          setOrder(found);
        }
      } catch {
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [orderId]);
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
          â† Back to menu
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

import { useState } from "react";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
const PAYMENT_METHODS = ["InstaPay", "Vodafone Cash", "Card", "Apple Pay"];
// Mock payment selector shown on the order tracking page.
function PaymentMock({ order, onPay }) {
  const [selectedMethod, setSelectedMethod] = useState("InstaPay");
  const [paying, setPaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  if (order.paymentStatus === "PAID") {
    return (
      <div className="rounded-[28px] bg-white border border-line p-6 shadow-sm mt-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">Payment confirmed (Mock)</p>
          <p className="text-sm text-ink font-semibold">Paid {order.total} EGP via {order.paymentMethod || "Mock"}</p>
        </div>
        <Badge variant="dark">PAID</Badge>
      </div>
    );
  }
  // Sends the mock payment request for the selected method.
  async function handlePay() {
    setPaying(true);
    setErrorMessage("");
    try {
      await onPay(selectedMethod);
    } catch {
      setErrorMessage("Could not complete mock payment.");
    } finally {
      setPaying(false);
    }
  }
  return (
    <div className="rounded-[28px] bg-white border border-line p-6 shadow-sm mt-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="font-display text-lg font-extrabold text-ink">Pay for your order</h3>
          <p className="text-xs text-muted">Demo mock payment · no real card or wallet needed.</p>
        </div>
        <Badge variant="light">UNPAID</Badge>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
        {PAYMENT_METHODS.map((method) => (
          <button
            key={method}
            type="button"
            onClick={() => setSelectedMethod(method)}
            className={`rounded-2xl px-3 py-2.5 text-xs font-semibold border cursor-pointer transition ${selectedMethod === method ? "bg-ink text-white border-ink" : "bg-cream text-ink border-line hover:border-ink/40"}`}
          >
            {method}
          </button>
        ))}
      </div>
      {errorMessage && <p className="text-xs text-coral mb-3">{errorMessage}</p>}
      <Button variant="primary" onClick={handlePay} disabled={paying} className="w-full">
        {paying ? "Processing..." : `Pay ${order.total} EGP with ${selectedMethod}`}
      </Button>
    </div>
  );
}
export default PaymentMock;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { getTables } from "../services/tableService";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
function QrCodesPage() {
  const [status, setStatus] = useState("loading");
  const [tables, setTables] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const fallbackOrigin = typeof window !== "undefined" ? window.location.origin : "http://localhost:5173";
  const publicUrl = import.meta.env.VITE_PUBLIC_URL || fallbackOrigin;
  useEffect(() => {
    async function loadTables() {
      try {
        const data = await getTables();
        setTables(data);
        setStatus("success");
      } catch {
        setErrorMessage("Could not load cafe tables.");
        setStatus("error");
      }
    }
    loadTables();
  }, []);
  function handleDownloadPng(tableLabel) {
    const canvas = document.getElementById(`qr-table-${tableLabel}`);
    if (!canvas) {
      return;
    }
    const link = document.createElement("a");
    link.download = `table-${tableLabel}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }
  if (status === "loading") {
    return <div className="w-full px-4 sm:px-6 lg:px-8 py-12 text-sm text-muted">Loading table QR codes...</div>;
  }
  if (status === "error") {
    return <div className="w-full px-4 sm:px-6 lg:px-8 py-12 text-sm text-coral">{errorMessage}</div>;
  }
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">Table QR Codes</h1>
          <p className="text-sm text-muted">Print or download a QR code for each table.</p>
        </div>
        <Button variant="dark" onClick={() => window.print()} className="min-h-[44px]">
          Print all
        </Button>
      </div>
      <Section>
        {tables.length === 0 ? (
          <div className="rounded-3xl bg-white border border-line p-8 text-center text-sm text-muted">
            No tables found. Add a table in the backend first.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tables.map((table) => {
              const label = table.number > 0 ? table.number : table.id;
              const targetUrl = `${publicUrl}/table/${table.qrToken}`;
              return (
                <div key={table.id} className="rounded-[24px] bg-white border border-line p-6 flex flex-col items-center text-center shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-coral mb-1">
                    Table {label}
                  </span>
                  <p className="text-xs text-muted mb-4">{table.seats} seats · {table.status}</p>
                  <div className="p-3 bg-cream rounded-2xl mb-4">
                    <QRCodeCanvas id={`qr-table-${label}`} value={targetUrl} size={180} includeMargin />
                  </div>
                  <Link to={`/table/${table.qrToken}`} className="inline-flex items-center min-h-[44px] text-[11px] font-semibold text-coral underline break-all mb-3">
                    {targetUrl}
                  </Link>
                  <Button variant="primary" onClick={() => handleDownloadPng(label)} className="w-full min-h-[44px] py-2 text-xs">
                    Download PNG
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </Section>
    </div>
  );
}
export default QrCodesPage;

import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { getTables } from "../services/tableService";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
// Printable QR code sheet for every cafe table with PNG download.
function QrCodesPage() {
  const [status, setStatus] = useState("loading");
  const [tables, setTables] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const publicUrl = import.meta.env.VITE_PUBLIC_URL || "http://localhost:5173";
  useEffect(() => {
    const controller = new AbortController();
    // Loads all tables from the backend.
    async function loadTables() {
      try {
        const data = await getTables(controller.signal);
        setTables(data);
        setStatus("success");
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") {
          return;
        }
        setErrorMessage("Could not load cafe tables.");
        setStatus("error");
      }
    }
    loadTables();
    return () => controller.abort();
  }, []);
  // Downloads the QR canvas for a specific table as a PNG file.
  function handleDownloadPng(tableNumber) {
    const canvas = document.getElementById(`qr-table-${tableNumber}`);
    if (!canvas) {
      return;
    }
    const link = document.createElement("a");
    link.download = `table-${tableNumber}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }
  if (status === "loading") {
    return <div className="container py-12 text-sm text-muted">Loading table QR codes...</div>;
  }
  if (status === "error") {
    return <div className="container py-12 text-sm text-coral">{errorMessage}</div>;
  }
  return (
    <div className="container py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">Table QR Codes</h1>
          <p className="text-sm text-muted">Print or download a QR code for each table.</p>
        </div>
        <Button variant="dark" onClick={() => window.print()}>
          Print all
        </Button>
      </div>
      <Section>
        {tables.length === 0 ? (
          <div className="rounded-3xl bg-white border border-line p-8 text-center text-sm text-muted">
            No tables found. Add a table in the backend first.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tables.map((table) => {
              const targetUrl = `${publicUrl}/table/${table.qrToken}`;
              return (
                <div key={table.id} className="rounded-[24px] bg-white border border-line p-6 flex flex-col items-center text-center shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-coral mb-1">
                    Table {table.number}
                  </span>
                  <p className="text-xs text-muted mb-4">{table.seats} seats · {table.status}</p>
                  <div className="p-3 bg-cream rounded-2xl mb-4">
                    <QRCodeCanvas id={`qr-table-${table.number}`} value={targetUrl} size={180} includeMargin />
                  </div>
                  <p className="text-[11px] text-muted break-all mb-4">{targetUrl}</p>
                  <Button variant="primary" onClick={() => handleDownloadPng(table.number)} className="w-full py-2 text-xs">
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

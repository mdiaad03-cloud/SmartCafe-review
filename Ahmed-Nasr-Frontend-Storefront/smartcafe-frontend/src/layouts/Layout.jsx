import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import QrScannerModal from "../components/QrScannerModal/QrScannerModal";
function Layout({ tableNumber, cartCount }) {
  const [scannerOpen, setScannerOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar tableNumber={tableNumber} cartCount={cartCount} onOpenScanner={() => setScannerOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QrScannerModal isOpen={scannerOpen} onClose={() => setScannerOpen(false)} />
    </div>
  );
}
export default Layout;

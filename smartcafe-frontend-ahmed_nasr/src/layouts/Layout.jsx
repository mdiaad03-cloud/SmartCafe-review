import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useSession } from "../context/SessionContext";
// Main page shell with shared Navbar, page Outlet, and Footer.
function Layout() {
  const { tableNumber, cartCount } = useSession();
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar tableNumber={tableNumber} cartCount={cartCount} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
export default Layout;

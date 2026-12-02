import { Link, NavLink } from "react-router-dom";
function Navbar({ tableNumber, cartCount = 0, onOpenScanner }) {
  return (
    <header className="bg-cream py-2.5">
      <div className="container flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/" className="inline-flex items-center gap-2.5 min-h-[44px]">
            <span className="w-9 h-9 rounded-xl bg-coral flex items-center justify-center text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <line x1="6" y1="2" x2="6" y2="4" />
                <line x1="10" y1="2" x2="10" y2="4" />
                <line x1="14" y1="2" x2="14" y2="4" />
              </svg>
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-ink">
              smart<span className="text-coral">cafe</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
            <NavLink to="/" end className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted hover:text-ink transition"}`}>
              Menu
            </NavLink>
            <NavLink to="/booking" className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted hover:text-ink transition"}`}>
              Booking
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted hover:text-ink transition"}`}>
              Dashboard
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onOpenScanner} className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-coral text-white text-xs font-semibold px-4 cursor-pointer hover:opacity-95">
            Scan QR
          </button>
          <div className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium px-3.5">
            <span className="w-2 h-2 rounded-full bg-live" />
            <span>{tableNumber ? `Table ${tableNumber} · Live` : "No table"}</span>
          </div>
          <div className="hidden sm:inline-flex items-center gap-2 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium px-3.5">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Table order · {cartCount}</span>
          </div>
        </div>
      </div>
      <nav className="container flex md:hidden items-center gap-1 text-xs font-semibold pt-1 overflow-x-auto">
        <NavLink to="/" end className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted"}`}>
          Menu
        </NavLink>
        <NavLink to="/booking" className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted"}`}>
          Booking
        </NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 ${isActive ? "text-ink border-b-2 border-coral" : "text-muted"}`}>
          Dashboard
        </NavLink>
        <NavLink to="/dashboard/qr" className={({ isActive }) => `inline-flex items-center min-h-[44px] px-3 whitespace-nowrap ${isActive ? "text-ink border-b-2 border-coral" : "text-muted"}`}>
          QR Codes
        </NavLink>
      </nav>
    </header>
  );
}
export default Navbar;

import { Link } from "react-router-dom";
// Fallback page shown when the route does not match any known path.
function NotFoundPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-coral mb-2">404</p>
      <h1 className="font-display text-4xl font-extrabold text-ink mb-3">Page not found</h1>
      <p className="text-sm text-muted mb-6">The link you opened does not exist. Scan your table QR code or return to the menu.</p>
      <Link to="/" className="rounded-full bg-ink text-white text-sm font-medium px-5 py-2.5">
        Back to menu
      </Link>
    </div>
  );
}
export default NotFoundPage;

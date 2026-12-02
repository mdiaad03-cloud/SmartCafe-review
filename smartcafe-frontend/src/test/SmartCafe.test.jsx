import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import QRCode from "qrcode";
import jsQR from "jsqr";
import ProductCard from "../components/ProductCard/ProductCard";
import CartPanel from "../components/CartPanel/CartPanel";
import DashboardOrders from "../components/DashboardOrders/DashboardOrders";
import PaymentMock from "../components/PaymentMock/PaymentMock";
import QrScannerModal from "../components/QrScannerModal/QrScannerModal";
import MenuPage from "../pages/MenuPage";
import BookingPage from "../pages/BookingPage";
import { calculateCartTotals } from "../utils/pricing";
import * as menuService from "../services/menuService";
import * as tableService from "../services/tableService";
import * as cartService from "../services/cartService";
import * as bookingService from "../services/bookingService";
vi.mock("../services/menuService");
vi.mock("../services/tableService");
vi.mock("../services/cartService");
vi.mock("../services/bookingService");
describe("Smart Cafe Frontend Tests", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });
  it("ProductCard renders drink info, badge, and calls onAddToCart", () => {
    const onAdd = vi.fn();
    const item = { id: 1, name: "Iced Spanish Latte", price: 85, badge: "Most loved" };
    render(<ProductCard item={item} colorIndex={0} onAddToCart={onAdd} />);
    expect(screen.getByText("Iced Spanish Latte")).toBeInTheDocument();
    expect(screen.getByText("Most loved")).toBeInTheDocument();
    expect(screen.getByText("85")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add Iced Spanish Latte" }));
    expect(onAdd).toHaveBeenCalledWith(item);
  });
  it("CartPanel calculates subtotal, 12% service, total, and empty state", () => {
    const { rerender } = render(<CartPanel tableNumber={4} cartItems={[]} />);
    expect(screen.getAllByText("Nothing yet. Tap + on a drink.").length).toBeGreaterThan(0);
    const cartItems = [
      { id: 1, quantity: 2, addedBy: "Mohamed", menuItem: { id: 1, name: "Latte", price: 50 } },
      { id: 2, quantity: 1, addedBy: "Sara", menuItem: { id: 2, name: "Tea", price: 50 } },
    ];
    rerender(<CartPanel tableNumber={4} cartItems={cartItems} />);
    expect(screen.getByText("Mohamed")).toBeInTheDocument();
    expect(screen.getByText("Sara")).toBeInTheDocument();
    expect(screen.getByText("18 EGP")).toBeInTheDocument();
    expect(screen.getByText("168 EGP")).toBeInTheDocument();
  });
  it("MenuPage shows loading and not-found status states", async () => {
    menuService.getCategories.mockReturnValue(new Promise(() => {}));
    menuService.getMenuItems.mockReturnValue(new Promise(() => {}));
    render(
      <MemoryRouter initialEntries={["/"]}>
        <MenuPage
          session={null}
          onSaveSession={vi.fn()}
          customerName=""
          onSaveCustomerName={vi.fn()}
          onCartCountChange={vi.fn()}
          activeCategory="All"
          onSelectCategory={vi.fn()}
          searchQuery=""
          onSearchChange={vi.fn()}
        />
      </MemoryRouter>
    );
    expect(screen.getByText("Loading menu...")).toBeInTheDocument();
    menuService.getCategories.mockRejectedValueOnce({ response: { status: 404 } });
    render(
      <MemoryRouter initialEntries={["/table/bad-token"]}>
        <Routes>
          <Route
            path="/table/:qrToken"
            element={
              <MenuPage
                session={null}
                onSaveSession={vi.fn()}
                customerName=""
                onSaveCustomerName={vi.fn()}
                onCartCountChange={vi.fn()}
                activeCategory="All"
                onSelectCategory={vi.fn()}
                searchQuery=""
                onSearchChange={vi.fn()}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByText("Table QR code not found.")).toBeInTheDocument());
  });
  it("MenuPage resolves QR flow and triggers category handler", async () => {
    const onSaveSession = vi.fn();
    const onSelectCategory = vi.fn();
    menuService.getCategories.mockResolvedValue([{ id: 1, name: "Coffee" }]);
    menuService.getMenuItems.mockResolvedValue([
      { id: 1, name: "Iced Spanish Latte", price: 85, category: { id: 1, name: "Coffee" } },
    ]);
    tableService.getTableByToken.mockResolvedValue({ id: 4, number: 4, qrToken: "tok-4" });
    tableService.startSession.mockResolvedValue({ id: 99, status: "ACTIVE" });
    cartService.getCart.mockResolvedValue([]);
    render(
      <MemoryRouter initialEntries={["/table/tok-4"]}>
        <Routes>
          <Route
            path="/table/:qrToken"
            element={
              <MenuPage
                session={null}
                onSaveSession={onSaveSession}
                customerName=""
                onSaveCustomerName={vi.fn()}
                onCartCountChange={vi.fn()}
                activeCategory="All"
                onSelectCategory={onSelectCategory}
                searchQuery=""
                onSearchChange={vi.fn()}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByText("Iced Spanish Latte")).toBeInTheDocument());
    expect(tableService.getTableByToken).toHaveBeenCalledWith("tok-4");
    expect(tableService.startSession).toHaveBeenCalledWith(4);
    expect(onSaveSession).toHaveBeenCalledWith({
      sessionId: 99,
      tableId: 4,
      tableNumber: 4,
      qrToken: "tok-4",
    });
    fireEvent.click(screen.getByRole("button", { name: "Coffee" }));
    expect(onSelectCategory).toHaveBeenCalledWith("Coffee");
  });
  it("BookingPage searches free tables and confirms a booking", async () => {
    bookingService.getBookings.mockResolvedValue([]);
    bookingService.getAvailableTables.mockResolvedValue([{ id: 1, number: 4, seats: 4 }]);
    bookingService.createBooking.mockResolvedValue({
      id: 10,
      customerName: "Mohamed",
      bookingDate: "2026-12-01",
      startTime: "18:00",
      endTime: "20:00",
      partySize: 2,
      status: "CONFIRMED",
      cafeTable: { number: 4 },
    });
    render(
      <MemoryRouter>
        <BookingPage />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByText("Find free tables")).toBeInTheDocument());
    fireEvent.click(screen.getByText("Find free tables"));
    await waitFor(() => expect(screen.getByText("Table 4 (4 seats)")).toBeInTheDocument());
    fireEvent.change(screen.getByPlaceholderText("Your name"), { target: { value: "Mohamed" } });
    fireEvent.change(screen.getByPlaceholderText("Phone number"), { target: { value: "01012345678" } });
    fireEvent.click(screen.getByText("Confirm booking"));
    await waitFor(() => expect(screen.getByText("Table booked for Mohamed.")).toBeInTheDocument());
  });
  it("PaymentMock selects method, calls onPay, and renders PAID state", async () => {
    const onPay = vi.fn().mockResolvedValue({});
    const { rerender } = render(<PaymentMock order={{ id: 1, total: 100, paymentStatus: "UNPAID" }} onPay={onPay} />);
    fireEvent.click(screen.getByText("Vodafone Cash"));
    fireEvent.click(screen.getByText("Pay 100 EGP with Vodafone Cash"));
    await waitFor(() => expect(onPay).toHaveBeenCalledWith("Vodafone Cash"));
    rerender(<PaymentMock order={{ id: 1, total: 100, paymentStatus: "PAID", paymentMethod: "Vodafone Cash" }} onPay={onPay} />);
    expect(screen.getByText("PAID")).toBeInTheDocument();
  });
  it("DashboardOrders renders newest first and triggers status updates", () => {
    const onUpdate = vi.fn();
    const orders = [
      { id: 1, total: 50, status: "PENDING", tableSession: { cafeTable: { number: 1 } } },
      { id: 2, total: 90, status: "PREPARING", tableSession: { cafeTable: { number: 4 } } },
    ];
    render(<DashboardOrders orders={orders} orderItemsMap={{}} onUpdateStatus={onUpdate} />);
    const headings = screen.getAllByText(/Order #/);
    expect(headings[0].textContent).toContain("Order #2");
    fireEvent.click(screen.getAllByText("READY")[0]);
    expect(onUpdate).toHaveBeenCalledWith(2, "READY");
  });
  it("QR code encodes and decodes back to the table URL", async () => {
    const targetUrl = "http://localhost:5173/table/abc-123";
    const matrix = QRCode.create(targetUrl);
    const size = matrix.modules.size;
    const scale = 4;
    const margin = 4;
    const dim = (size + margin * 2) * scale;
    const rgba = new Uint8ClampedArray(dim * dim * 4);
    for (let y = 0; y < dim; y++) {
      for (let x = 0; x < dim; x++) {
        const mx = Math.floor(x / scale) - margin;
        const my = Math.floor(y / scale) - margin;
        const dark = mx >= 0 && my >= 0 && mx < size && my < size && matrix.modules.get(mx, my);
        const val = dark ? 0 : 255;
        const idx = (y * dim + x) * 4;
        rgba[idx] = val;
        rgba[idx + 1] = val;
        rgba[idx + 2] = val;
        rgba[idx + 3] = 255;
      }
    }
    const decoded = jsQR(rgba, dim, dim);
    expect(decoded).not.toBeNull();
    expect(decoded.data).toBe(targetUrl);
  });
  it("calculateCartTotals computes 12% service matching order total", () => {
    const items = [
      { quantity: 2, menuItem: { price: 85 } },
      { quantity: 1, menuItem: { price: 40 } },
    ];
    const result = calculateCartTotals(items);
    expect(result.subtotal).toBe(210);
    expect(result.service).toBe(25);
    expect(result.total).toBe(235);
  });
  it("QrScannerModal handles permission denied and no camera", async () => {
    tableService.getTables.mockResolvedValue([]);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: vi.fn().mockRejectedValue({ name: "NotAllowedError" }) },
    });
    const { rerender } = render(
      <MemoryRouter>
        <QrScannerModal isOpen={true} onClose={vi.fn()} />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByText(/Camera permission denied/)).toBeInTheDocument());
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: vi.fn().mockRejectedValue({ name: "NotFoundError" }) },
    });
    rerender(
      <MemoryRouter>
        <QrScannerModal isOpen={false} onClose={vi.fn()} />
      </MemoryRouter>
    );
    rerender(
      <MemoryRouter>
        <QrScannerModal isOpen={true} onClose={vi.fn()} />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByText(/No camera found/)).toBeInTheDocument());
  });
});

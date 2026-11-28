"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Coffee,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  Menu as MenuIcon,
  Minus,
  MoreHorizontal,
  Package,
  Percent,
  Plus,
  Printer,
  Search,
  Settings,
  ShoppingBag,
  ShoppingBasket,
  SlidersHorizontal,
  Store,
  Trash2,
  Users,
  Wallet,
  X,
} from "lucide-react";

const initialProducts = [
  {
    id: "kopi-susu",
    name: "Kopi Susu Gula Aren",
    category: "Minuman",
    price: 25000,
    image: "photo-1461023058943-07fcbe16d735",
    description: "Espresso, susu, gula aren",
    available: true,
    variants: true,
  },
  {
    id: "latte",
    name: "Café Latte",
    category: "Minuman",
    price: 28000,
    image: "photo-1495474472287-4d71bcdd2085",
    description: "Espresso dan susu steamed",
    available: true,
    variants: true,
  },
  {
    id: "americano",
    name: "Americano",
    category: "Minuman",
    price: 22000,
    image: "photo-1511920170033-f8396924c348",
    description: "Espresso dengan air",
    available: true,
    variants: false,
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "Minuman",
    price: 18000,
    image: "photo-1510707577719-ae7c14805e3a",
    description: "Double shot",
    available: true,
    variants: false,
  },
  {
    id: "matcha",
    name: "Matcha Latte",
    category: "Minuman",
    price: 29000,
    image: "photo-1515823064-d6e0c04616a7",
    description: "Matcha Jepang dan susu",
    available: true,
    variants: true,
  },
  {
    id: "cokelat",
    name: "Cokelat Hangat",
    category: "Minuman",
    price: 26000,
    image: "photo-1541167760496-1628856ab772",
    description: "Cokelat pekat, susu segar",
    available: true,
    variants: true,
  },
  {
    id: "lemon-tea",
    name: "Teh Lemon",
    category: "Minuman",
    price: 22000,
    image: "photo-1556679343-c7306c1976bc",
    description: "Teh hitam dan lemon",
    available: true,
    variants: false,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "Minuman",
    price: 27000,
    image: "photo-1517701604599-bb29b565090c",
    description: "Seduh dingin 18 jam",
    available: true,
    variants: false,
  },
  {
    id: "croissant",
    name: "Croissant Mentega",
    category: "Camilan",
    price: 20000,
    image: "photo-1555507036-ab1f4038808a",
    description: "Pastry panggang harian",
    available: true,
    variants: false,
  },
  {
    id: "pain-chocolat",
    name: "Pain au Chocolat",
    category: "Camilan",
    price: 24000,
    image: "photo-1623334044303-241021148842",
    description: "Cokelat dark di dalamnya",
    available: true,
    variants: false,
  },
  {
    id: "cheesecake",
    name: "Basque Cheesecake",
    category: "Camilan",
    price: 32000,
    image: "photo-1578985545062-69928b1d9587",
    description: "Lembut dengan bagian atas karamel",
    available: true,
    variants: false,
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "Camilan",
    price: 22000,
    image: "photo-1509440159596-0249088772ff",
    description: "Pisang matang dan kayu manis",
    available: true,
    variants: false,
  },
];

const categories = ["Semua", "Minuman", "Makanan", "Camilan"];
const legacyCategories = {
  Kopi: "Minuman",
  "Non-kopi": "Minuman",
  Pastry: "Camilan",
};
const navigation = [
  { id: "kasir", label: "Kasir", icon: LayoutDashboard },
  { id: "laporan", label: "Laporan", icon: BarChart3 },
  { id: "menu", label: "Menu", icon: Package },
  { id: "diskon", label: "Diskon", icon: Percent },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
];
const photoUrl = (image, width = 560) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&h=380&q=82`;
const productImageUrl = (image, width = 560) =>
  image.startsWith("data:image/") ? image : photoUrl(image, width);
const money = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
const dateInputValue = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const monthInputValue = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
const formatReportDate = (value) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));

function readStorage() {
  const fallback = {
    products: initialProducts,
    orders: [],
    shifts: [],
    taxRate: 10,
    outletName: "Rexa Cafe",
    outletAddress: "",
    receiptNote: "Terima kasih sudah mampir.",
    shiftOpen: false,
    openingCash: 0,
    shiftStartedAt: null,
    shiftEmployees: [],
  };
  try {
    const saved = JSON.parse(localStorage.getItem("rexa-pos") || "null");
    if (!saved) return fallback;
    const savedProducts = Array.isArray(saved.products) ? saved.products : [];
    const initialProductIds = new Set(
      initialProducts.map((product) => product.id),
    );
    return {
      ...fallback,
      ...saved,
      products: [
        ...initialProducts.map((product) => ({
          ...product,
          ...savedProducts.find(
            (savedProduct) => savedProduct.id === product.id,
          ),
        })),
        ...savedProducts.filter(
          (savedProduct) => !initialProductIds.has(savedProduct.id),
        ),
      ].map((product) => ({
        ...product,
        category: legacyCategories[product.category] || product.category,
      })),
    };
  } catch {
    return fallback;
  }
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem("rexa-cart") || "[]");
  } catch {
    return [];
  }
}

function IconButton({ label, onClick, children, className = "" }) {
  return (
    <button
      className={`icon-button ${className}`}
      type="button"
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Modal({ title, eyebrow, onClose, children, className = "" }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className={`modal-card ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
      >
        <header className="modal-heading">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id="modal-heading">{title}</h2>
          </div>
          <IconButton label="Tutup" onClick={onClose}>
            <X size={19} />
          </IconButton>
        </header>
        {children}
      </section>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article
      className={`product-card ${!product.available ? "is-unavailable" : ""}`}
    >
      <button
        className="product-photo"
        type="button"
        onClick={() => product.available && onAdd(product)}
        disabled={!product.available}
        aria-label={`Tambah ${product.name}`}
      >
        <img
          src={productImageUrl(product.image)}
          alt={product.name}
          loading="lazy"
        />
        {!product.available && <span className="unavailable-label">Habis</span>}
        <span className="photo-add" aria-hidden="true">
          <Plus size={17} />
        </span>
      </button>
      <div className="product-copy">
        <div className="product-title-row">
          <h3>{product.name}</h3>
          {product.variants && <span className="variant-marker">Pilihan</span>}
        </div>
        <p>{product.description}</p>
        <strong className="product-price">
          {product.discount > 0 && <del>{money(product.price)}</del>}
          <span>
            {money(
              Math.round(product.price * (1 - (product.discount || 0) / 100)),
            )}
          </span>
          {product.discount > 0 && <small>-{product.discount}%</small>}
        </strong>
      </div>
    </article>
  );
}

function EmptyCart({ onBrowse }) {
  return (
    <div className="empty-cart">
      <span className="empty-cart-icon">
        <ShoppingBasket size={25} strokeWidth={1.5} />
      </span>
      <h3>Pesanan masih kosong</h3>
      <p>Pilih menu untuk memulai pesanan.</p>
      <button className="text-button" type="button" onClick={onBrowse}>
        Lihat menu <ArrowRight size={15} />
      </button>
    </div>
  );
}

function NotificationModal({
  store,
  cart,
  orderCount,
  onClose,
  onOpenShift,
}) {
  const activeItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const shiftEmployees = (store.shiftEmployees || []).join(" & ");
  const items = [
    {
      icon: store.shiftOpen ? Check : Wallet,
      title: store.shiftOpen ? "Shift sedang berjalan" : "Shift belum dibuka",
      description: store.shiftOpen
        ? `Petugas: ${shiftEmployees || "belum ditentukan"}.`
        : "Buka shift sebelum mulai menerima transaksi.",
    },
    {
      icon: ShoppingBasket,
      title: "Pesanan aktif",
      description: activeItemCount
        ? `${activeItemCount} item sedang ada di tagihan.`
        : "Belum ada item di tagihan saat ini.",
    },
    {
      icon: FileText,
      title: "Riwayat transaksi",
      description: `${orderCount} transaksi tersimpan di perangkat ini.`,
    },
  ];

  return (
    <Modal
      title="Notifikasi"
      eyebrow="Informasi operasional"
      onClose={onClose}
      className="utility-modal"
    >
      <div className="utility-list">
        {items.map(({ icon: Icon, title, description }) => (
          <div className="utility-row" key={title}>
            <span className="utility-row-icon">
              <Icon size={17} />
            </span>
            <span className="utility-row-copy">
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
          </div>
        ))}
      </div>
      {!store.shiftOpen && (
        <button
          className="primary-action utility-primary"
          type="button"
          onClick={onOpenShift}
        >
          Buka shift <ArrowRight size={16} />
        </button>
      )}
    </Modal>
  );
}

function HelpModal({ onClose }) {
  const topics = [
    ["01", "Mulai shift", "Buka shift dan masukkan nama petugas sebelum menerima pesanan."],
    ["02", "Buat tagihan", "Pilih menu, atur jumlah dan detail, lalu tambahkan ke tagihan."],
    ["03", "Selesaikan pembayaran", "Isi nama pemesan bila perlu, pilih metode bayar, lalu konfirmasi."],
    ["04", "Laporan dan ekspor", "Pilih rentang waktu di Laporan; ekspor Excel mengikuti filter tersebut."],
  ];

  return (
    <Modal
      title="Pusat bantuan"
      eyebrow="Panduan singkat"
      onClose={onClose}
      className="utility-modal"
    >
      <div className="help-topic-list">
        {topics.map(([number, title, description]) => (
          <div className="help-topic" key={number}>
            <span>{number}</span>
            <div>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="help-note">
        Data kasir tersimpan di browser pada perangkat ini. Jika butuh bantuan
        lebih lanjut, hubungi pemilik outlet.
      </p>
    </Modal>
  );
}

function AccountModal({ outletName, store, onClose, onLock }) {
  const shiftEmployees = (store.shiftEmployees || []).join(" & ");

  return (
    <Modal
      title="Menu kasir"
      eyebrow="Akun dan keamanan"
      onClose={onClose}
      className="small-modal"
    >
      <div className="account-summary">
        <span className="account-avatar">K</span>
        <span>
          <strong>Kasir</strong>
          <small>{outletName}</small>
        </span>
      </div>
      <p className="account-shift-status">
        {store.shiftOpen
          ? `Shift aktif${shiftEmployees ? ` · ${shiftEmployees}` : ""}.`
          : "Shift belum dibuka."}
      </p>
      <button
        className="primary-action account-lock-action"
        type="button"
        onClick={onLock}
      >
        <LockKeyhole size={16} />
        Kunci aplikasi
      </button>
    </Modal>
  );
}

function compressProductImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gambar tidak dapat dibaca."));
    reader.onload = () => {
      const source = reader.result;
      if (typeof source !== "string") {
        reject(new Error("Gambar tidak dapat dibaca."));
        return;
      }

      const image = new Image();
      image.onerror = () => reject(new Error("File gambar tidak valid."));
      image.onload = () => {
        const scale = Math.min(1, 800 / image.width, 600 / image.height);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Gambar tidak dapat diproses di browser ini."));
          return;
        }

        context.fillStyle = "#fffefa";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.src = source;
    };
    reader.readAsDataURL(file);
  });
}

function NewProductModal({ onClose, onSave }) {
  const [image, setImage] = useState("");
  const [imageError, setImageError] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const hasSupportedType =
      ["image/jpeg", "image/png"].includes(file.type) ||
      /\.(jpe?g|png)$/i.test(file.name);
    if (!hasSupportedType) {
      setImage("");
      setImageError("Pilih gambar berformat JPG atau PNG.");
      event.target.value = "";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setImage("");
      setImageError("Ukuran gambar maksimal 8 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setImageError("");
    try {
      setImage(await compressProductImage(file));
    } catch (error) {
      setImage("");
      setImageError(
        error instanceof Error ? error.message : "Gambar gagal diproses.",
      );
      event.target.value = "";
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!image || uploading) return;

    const form = new FormData(event.currentTarget);
    onSave({
      id: `custom-${Date.now()}`,
      name: String(form.get("name")).trim(),
      category: String(form.get("category")),
      price: Number(form.get("price")),
      description: String(form.get("description")).trim(),
      image,
      available: true,
      variants: false,
    });
  };

  return (
    <Modal
      title="Tambah menu"
      eyebrow="Katalog outlet"
      onClose={onClose}
      className="new-product-modal"
    >
      <form className="new-product-form" onSubmit={handleSubmit}>
        <label className="modal-label">
          Nama menu
          <input
            name="name"
            required
            maxLength={60}
            placeholder="Contoh: Es Kopi Susu"
          />
        </label>
        <div className="new-product-fields">
          <label className="modal-label">
            Kelompok menu
            <select name="category" defaultValue="Minuman">
              {categories.slice(1).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="modal-label">
            Harga
            <input
              name="price"
              type="number"
              min="1"
              step="1"
              required
              placeholder="25000"
            />
          </label>
        </div>
        <label className="modal-label">
          Deskripsi
          <input
            name="description"
            maxLength={100}
            placeholder="Deskripsi singkat (opsional)"
          />
        </label>
        <label className="modal-label">
          Foto menu
          <input
            type="file"
            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
            required
            onChange={handleImageChange}
          />
          <small className="image-upload-note">
            JPG atau PNG, maksimal 8 MB. Gambar diperkecil dan disimpan di
            browser ini.
          </small>
        </label>
        {imageError && (
          <p className="image-upload-error" role="alert">
            {imageError}
          </p>
        )}
        {image && (
          <img
            className="new-product-preview"
            src={image}
            alt="Pratinjau foto menu"
          />
        )}
        <button
          className="primary-action modal-primary"
          type="submit"
          disabled={!image || uploading}
        >
          {uploading ? "Memproses gambar..." : "Simpan menu"}
          {!uploading && <ArrowRight size={16} />}
        </button>
      </form>
    </Modal>
  );
}

export default function App() {
  const [store, setStore] = useState(readStorage);
  const [activeView, setActiveView] = useState("kasir");
  const [category, setCategory] = useState("Semua");
  const [managementCategory, setManagementCategory] = useState("Semua");
  const [discountCategory, setDiscountCategory] = useState("Semua");
  const [reportPeriod, setReportPeriod] = useState("today");
  const [reportEmployee, setReportEmployee] = useState("all");
  const [reportMonth, setReportMonth] = useState(() =>
    monthInputValue(new Date()),
  );
  const [reportStartDate, setReportStartDate] = useState(() =>
    dateInputValue(new Date()),
  );
  const [reportEndDate, setReportEndDate] = useState(() =>
    dateInputValue(new Date()),
  );
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(readCart);
  const [discountDrafts, setDiscountDrafts] = useState({});
  const [orderKind, setOrderKind] = useState("Makan di tempat");
  const [guestLabel, setGuestLabel] = useState("");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("rexa-pos", JSON.stringify(store));
    } catch (error) {
      if (
        error instanceof DOMException &&
        (error.name === "QuotaExceededError" || error.code === 22)
      ) {
        setToast("Penyimpanan browser penuh. Perubahan belum tersimpan.");
        return;
      }
      throw error;
    }
  }, [store]);

  useEffect(() => {
    localStorage.setItem("rexa-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const visibleProducts = useMemo(
    () =>
      store.products.filter((product) => {
        const categoryMatches =
          category === "Semua" || product.category === category;
        return (
          categoryMatches &&
          product.name.toLowerCase().includes(search.trim().toLowerCase())
        );
      }),
    [category, search, store.products],
  );
  const managementProducts = useMemo(
    () =>
      store.products.filter(
        (product) =>
          managementCategory === "Semua" ||
          product.category === managementCategory,
      ),
    [managementCategory, store.products],
  );
  const discountProducts = useMemo(
    () =>
      store.products.filter(
        (product) =>
          discountCategory === "Semua" ||
          product.category === discountCategory,
      ),
    [discountCategory, store.products],
  );

  const totals = useMemo(() => {
    const gross = cart.reduce(
      (sum, item) => sum + (item.price + item.addOn) * item.quantity,
      0,
    );
    const discount = cart.reduce(
      (sum, item) =>
        sum +
        Math.round(
          ((item.price + item.addOn) * item.quantity * item.discount) / 100,
        ),
      0,
    );
    const subtotal = gross - discount;
    const tax = Math.round((subtotal * store.taxRate) / 100);
    return { gross, discount, subtotal, tax, total: subtotal + tax };
  }, [cart, store.taxRate]);

  const reportRange = useMemo(() => {
    const today = dateInputValue(new Date());
    const [year, month] = (reportMonth || monthInputValue(new Date()))
      .split("-")
      .map(Number);
    const monthStart = `${reportMonth || monthInputValue(new Date())}-01`;
    const monthEnd = dateInputValue(new Date(year, month, 0));

    if (reportPeriod === "today") {
      return {
        start: today,
        end: today,
        label: `Hari ini · ${formatReportDate(today)}`,
      };
    }
    if (reportPeriod === "yesterday") {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const date = dateInputValue(yesterday);
      return {
        start: date,
        end: date,
        label: `Kemarin · ${formatReportDate(date)}`,
      };
    }
    if (reportPeriod === "this-month") {
      const currentMonth = monthInputValue(new Date());
      const [currentYear, currentMonthNumber] = currentMonth
        .split("-")
        .map(Number);
      const start = `${currentMonth}-01`;
      const end = dateInputValue(
        new Date(currentYear, currentMonthNumber, 0),
      );
      return {
        start,
        end,
        label: `Bulan ini · ${new Intl.DateTimeFormat("id-ID", {
          month: "long",
          year: "numeric",
        }).format(new Date(`${start}T12:00:00`))}`,
      };
    }
    if (reportPeriod === "month") {
      return {
        start: monthStart,
        end: monthEnd,
        label: new Intl.DateTimeFormat("id-ID", {
          month: "long",
          year: "numeric",
        }).format(new Date(`${monthStart}T12:00:00`)),
      };
    }
    if (reportPeriod === "custom") {
      const start = reportStartDate || reportEndDate;
      const end = reportEndDate || reportStartDate;
      return {
        start,
        end,
        label:
          start === end
            ? formatReportDate(start)
            : `${formatReportDate(start)} – ${formatReportDate(end)}`,
      };
    }
    return { start: "", end: "", label: "Semua data" };
  }, [reportEndDate, reportMonth, reportPeriod, reportStartDate]);

  const matchesReportRange = (value) => {
    const parsedDate = new Date(value);
    if (Number.isNaN(parsedDate.getTime())) return false;
    const date = dateInputValue(parsedDate);
    return (
      (!reportRange.start || date >= reportRange.start) &&
      (!reportRange.end || date <= reportRange.end)
    );
  };
  const shiftEmployeesByStart = useMemo(() => {
    const employeesByStart = new Map(
      store.shifts.map((shift) => [
        shift.startedAt,
        shift.employees || [],
      ]),
    );
    if (store.shiftOpen && store.shiftStartedAt) {
      employeesByStart.set(
        store.shiftStartedAt,
        store.shiftEmployees || [],
      );
    }
    return employeesByStart;
  }, [
    store.shiftEmployees,
    store.shiftOpen,
    store.shiftStartedAt,
    store.shifts,
  ]);
  const employeesForOrder = (order) =>
    order.shiftEmployees?.length
      ? order.shiftEmployees
      : shiftEmployeesByStart.get(order.shiftStartedAt) || [];
  const employeeNamesForOrder = (order) =>
    employeesForOrder(order).join(" & ");
  const reportEmployees = useMemo(
    () =>
      [
        ...new Set([
          ...store.orders.flatMap((order) => employeesForOrder(order)),
          ...store.shifts.flatMap((shift) => shift.employees || []),
          ...(store.shiftOpen ? store.shiftEmployees || [] : []),
        ]),
      ]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b, "id")),
    [
      shiftEmployeesByStart,
      store.orders,
      store.shiftEmployees,
      store.shiftOpen,
      store.shifts,
    ],
  );
  const reportOrders = useMemo(
    () =>
      store.orders.filter(
        (order) =>
          matchesReportRange(order.createdAt) &&
          (reportEmployee === "all" ||
            employeesForOrder(order).includes(reportEmployee)),
      ),
    [
      reportEmployee,
      reportRange.end,
      reportRange.start,
      shiftEmployeesByStart,
      store.orders,
    ],
  );
  const reportShifts = useMemo(
    () =>
      store.shifts.filter(
        (shift) =>
          matchesReportRange(shift.startedAt) &&
          (reportEmployee === "all" ||
            (shift.employees || []).includes(reportEmployee)),
      ),
    [reportEmployee, reportRange.end, reportRange.start, store.shifts],
  );

  const reportStats = useMemo(
    () => ({
      gross: reportOrders.reduce((sum, order) => sum + order.gross, 0),
      discounts: reportOrders.reduce((sum, order) => sum + order.discount, 0),
      net: reportOrders.reduce((sum, order) => sum + order.subtotal, 0),
      tax: reportOrders.reduce((sum, order) => sum + order.tax, 0),
      total: reportOrders.reduce((sum, order) => sum + order.total, 0),
      average: reportOrders.length
        ? reportOrders.reduce((sum, order) => sum + order.total, 0) /
          reportOrders.length
        : 0,
      cash: reportOrders
        .filter((order) => order.paymentMethod === "Tunai")
        .reduce((sum, order) => sum + order.total, 0),
      qris: reportOrders
        .filter((order) => order.paymentMethod === "QRIS")
        .reduce((sum, order) => sum + order.total, 0),
    }),
    [reportOrders],
  );
  const menuStats = useMemo(() => {
    const totalsByMenu = new Map();
    reportOrders.forEach((order) => {
      order.items.forEach((item) => {
        const gross = (item.price + item.addOn) * item.quantity;
        const discount = Math.round((gross * item.discount) / 100);
        const current = totalsByMenu.get(item.name) || {
          name: item.name,
          quantity: 0,
          gross: 0,
          discount: 0,
          net: 0,
        };
        current.quantity += item.quantity;
        current.gross += gross;
        current.discount += discount;
        current.net += gross - discount;
        totalsByMenu.set(item.name, current);
      });
    });
    return [...totalsByMenu.values()].sort((a, b) => b.net - a.net);
  }, [reportOrders]);

  const notify = (message) => setToast(message);
  const lockApplication = async () => {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        notify("Aplikasi gagal dikunci. Silakan coba lagi.");
        return;
      }
      window.location.replace("/login");
    } catch (error) {
      console.error("Gagal mengunci sesi RexaPOS.", error);
      notify("Aplikasi gagal dikunci. Periksa koneksi lalu coba lagi.");
    }
  };
  const setView = (view) => {
    setActiveView(view);
    setIsNavOpen(false);
    setMobileCartOpen(false);
  };

  const addToCart = (
    product,
    variant = "Reguler",
    addOn = 0,
    quantity = 1,
    note = "",
  ) => {
    if (!store.shiftOpen) {
      notify("Buka shift terlebih dahulu untuk menerima pesanan.");
      return;
    }
    const discount = product.discount || 0;
    const key = JSON.stringify([product.id, variant, addOn, note, discount]);
    setCart((items) => {
      const current = items.find((item) => item.key === key);
      return current
        ? items.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        : [
            ...items,
            {
              key,
              productId: product.id,
              name: product.name,
              variant,
              price: product.price,
              addOn,
              quantity,
              discount,
              note,
            },
          ];
    });
    setToast("");
  };

  const adjustQuantity = (key, step) => {
    setCart((items) =>
      items.flatMap((item) => {
        if (item.key !== key) return [item];
        const quantity = item.quantity + step;
        return quantity > 0 ? [{ ...item, quantity }] : [];
      }),
    );
  };

  const updateCartItem = (key, changes) => {
    setCart((items) =>
      items.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    );
  };

  const beginAdd = (product) => {
    if (!store.shiftOpen) {
      notify("Buka shift terlebih dahulu untuk menerima pesanan.");
      return;
    }
    setModal({ type: "variant", product });
  };

  const openShift = (openingCash, employeeNames) => {
    setStore((current) => ({
      ...current,
      shiftOpen: true,
      openingCash,
      shiftStartedAt: new Date().toISOString(),
      shiftEmployees: employeeNames,
    }));
    setModal(null);
    notify("Shift dibuka. Kasir siap menerima pesanan.");
  };

  const expectedCash =
    store.openingCash +
    store.orders
      .filter(
        (order) =>
          order.shiftStartedAt === store.shiftStartedAt &&
          order.paymentMethod === "Tunai",
      )
      .reduce((sum, order) => sum + order.total, 0);

  const exportReport = async () => {
    setIsExporting(true);
    try {
      const { default: ExcelJS } = await import("exceljs");
      const workbook = new ExcelJS.Workbook();
      const reportFilename = reportRange.start
        ? `${reportRange.start}_${reportRange.end}`
        : "semua-data";
      workbook.creator = store.outletName;
      workbook.created = new Date();

      const styleHeader = (worksheet) => {
        const header = worksheet.getRow(1);
        header.font = { bold: true, color: { argb: "FFFFFFFF" } };
        header.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF795B42" },
        };
        header.alignment = { vertical: "middle" };
        worksheet.views = [{ state: "frozen", ySplit: 1 }];
      };

      const summary = workbook.addWorksheet("Ringkasan");
      summary.columns = [
        { header: "Ringkasan", key: "label", width: 28 },
        { header: "Nilai", key: "value", width: 26 },
      ];
      summary.addRows([
        ["Outlet", store.outletName],
        ["Periode laporan", reportRange.label],
        [
          "Petugas shift",
          reportEmployee === "all" ? "Semua petugas" : reportEmployee,
        ],
        ["Transaksi lunas", reportOrders.length],
        ["Penjualan kotor", reportStats.gross],
        ["Diskon", reportStats.discounts],
        ["Penjualan bersih", reportStats.net],
        ["Pajak PBJT", reportStats.tax],
        ["Total diterima", reportStats.total],
        ["Pembayaran tunai", reportStats.cash],
        ["Pembayaran QRIS", reportStats.qris],
        ["Rata-rata per transaksi", reportStats.average],
        ["Diekspor pada", new Date()],
      ]);
      styleHeader(summary);
      summary.getColumn(2).eachCell((cell, rowNumber) => {
        if (rowNumber >= 6 && rowNumber <= 13) cell.numFmt = '"Rp" #,##0';
      });
      summary.getCell("B14").numFmt = "yyyy-mm-dd hh:mm";

      const transactions = workbook.addWorksheet("Transaksi");
      transactions.columns = [
        { header: "No. pesanan", key: "number", width: 15 },
        { header: "Waktu", key: "createdAt", width: 21 },
        { header: "Jenis pesanan", key: "kind", width: 18 },
        { header: "Nama pemesan", key: "label", width: 28 },
        { header: "Pembayaran", key: "paymentMethod", width: 15 },
        { header: "Penjualan kotor", key: "gross", width: 19 },
        { header: "Diskon", key: "discount", width: 16 },
        { header: "Subtotal", key: "subtotal", width: 16 },
        { header: "PBJT", key: "tax", width: 16 },
        { header: "Total", key: "total", width: 16 },
        { header: "Uang diterima", key: "received", width: 18 },
        { header: "Kembalian", key: "change", width: 16 },
        { header: "Rincian menu", key: "items", width: 60 },
        { header: "Petugas shift", key: "employees", width: 30 },
      ];
      reportOrders.forEach((order) => {
        transactions.addRow({
          number: order.number,
          createdAt: new Date(order.createdAt),
          kind: order.kind,
          label: order.label || "",
          paymentMethod: order.paymentMethod,
          gross: order.gross,
          discount: order.discount,
          subtotal: order.subtotal,
          tax: order.tax,
          total: order.total,
          received: order.received,
          change: order.change,
          items: order.items
            .map(
              (item) =>
                `${item.quantity} × ${item.name} (${item.variant})`,
            )
            .join("\n"),
          employees: employeeNamesForOrder(order),
        });
      });
      styleHeader(transactions);
      transactions.autoFilter = {
        from: "A1",
        to: `N${Math.max(1, transactions.rowCount)}`,
      };
      transactions.getColumn(2).numFmt = "yyyy-mm-dd hh:mm";
      for (let column = 6; column <= 12; column += 1) {
        transactions.getColumn(column).numFmt = '"Rp" #,##0';
      }

      const itemsSheet = workbook.addWorksheet("Rincian menu");
      itemsSheet.columns = [
        { header: "No. pesanan", key: "number", width: 15 },
        { header: "Waktu", key: "createdAt", width: 21 },
        { header: "Menu", key: "name", width: 28 },
        { header: "Varian / catatan", key: "variant", width: 32 },
        { header: "Jumlah", key: "quantity", width: 12 },
        { header: "Harga dasar", key: "price", width: 17 },
        { header: "Tambahan", key: "addOn", width: 16 },
        { header: "Diskon (%)", key: "discountPercent", width: 14 },
        { header: "Nilai diskon", key: "discount", width: 17 },
        { header: "Subtotal baris", key: "subtotal", width: 18 },
        { header: "Pembayaran", key: "paymentMethod", width: 15 },
        { header: "Petugas shift", key: "employees", width: 30 },
      ];
      reportOrders.forEach((order) => {
        order.items.forEach((item) => {
          const gross = (item.price + item.addOn) * item.quantity;
          const discount = Math.round((gross * item.discount) / 100);
          itemsSheet.addRow({
            number: order.number,
            createdAt: new Date(order.createdAt),
            name: item.name,
            variant: item.variant,
            quantity: item.quantity,
            price: item.price,
            addOn: item.addOn,
            discountPercent: item.discount,
            discount,
            subtotal: gross - discount,
            paymentMethod: order.paymentMethod,
            employees: employeeNamesForOrder(order),
          });
        });
      });
      styleHeader(itemsSheet);
      itemsSheet.autoFilter = {
        from: "A1",
        to: `L${Math.max(1, itemsSheet.rowCount)}`,
      };
      itemsSheet.getColumn(2).numFmt = "yyyy-mm-dd hh:mm";
      for (const column of [6, 7, 9, 10]) {
        itemsSheet.getColumn(column).numFmt = '"Rp" #,##0';
      }
      itemsSheet.getColumn(8).numFmt = '0"%"';

      const menuSummary = workbook.addWorksheet("Rekap menu");
      menuSummary.columns = [
        { header: "Menu", key: "name", width: 30 },
        { header: "Jumlah terjual", key: "quantity", width: 18 },
        { header: "Penjualan kotor", key: "gross", width: 20 },
        { header: "Diskon", key: "discount", width: 18 },
        { header: "Penjualan bersih", key: "net", width: 20 },
      ];
      menuStats.forEach((item) => menuSummary.addRow(item));
      styleHeader(menuSummary);
      menuSummary.autoFilter = {
        from: "A1",
        to: `E${Math.max(1, menuSummary.rowCount)}`,
      };
      for (const column of [3, 4, 5]) {
        menuSummary.getColumn(column).numFmt = '"Rp" #,##0';
      }

      const shifts = workbook.addWorksheet("Rekap shift");
      shifts.columns = [
        { header: "Status", key: "status", width: 16 },
        { header: "Waktu buka", key: "startedAt", width: 21 },
        { header: "Waktu tutup", key: "endedAt", width: 21 },
        { header: "Petugas shift", key: "employees", width: 32 },
        { header: "Modal awal", key: "openingCash", width: 17 },
        { header: "Kas seharusnya", key: "expectedCash", width: 20 },
        { header: "Kas fisik", key: "physicalCash", width: 17 },
        { header: "Selisih", key: "difference", width: 16 },
        { header: "Jumlah transaksi", key: "orderCount", width: 19 },
        { header: "Catatan", key: "note", width: 36 },
      ];
      reportShifts.forEach((shift) => {
        shifts.addRow({
          status: "Ditutup",
          startedAt: new Date(shift.startedAt),
          endedAt: new Date(shift.endedAt),
          employees: (shift.employees || []).join(" & "),
          openingCash: shift.openingCash ?? "",
          expectedCash: shift.expectedCash,
          physicalCash: shift.physicalCash,
          difference: shift.difference,
          orderCount: shift.orderCount,
          note: shift.note || "",
        });
      });
      if (
        store.shiftOpen &&
        matchesReportRange(store.shiftStartedAt) &&
        (reportEmployee === "all" ||
          (store.shiftEmployees || []).includes(reportEmployee))
      ) {
        shifts.addRow({
          status: "Berjalan",
          startedAt: new Date(store.shiftStartedAt),
          employees: (store.shiftEmployees || []).join(" & "),
          openingCash: store.openingCash,
          expectedCash,
          orderCount: store.orders.filter(
            (order) => order.shiftStartedAt === store.shiftStartedAt,
          ).length,
        });
      }
      styleHeader(shifts);
      shifts.autoFilter = {
        from: "A1",
        to: `J${Math.max(1, shifts.rowCount)}`,
      };
      for (const column of [2, 3]) {
        shifts.getColumn(column).numFmt = "yyyy-mm-dd hh:mm";
      }
      for (const column of [5, 6, 7, 8]) {
        shifts.getColumn(column).numFmt = '"Rp" #,##0';
      }

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `rexapos-laporan-${reportFilename}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify("Laporan Excel berhasil diunduh.");
    } catch (error) {
      console.error("Gagal mengekspor laporan Excel.", error);
      notify("Ekspor Excel gagal. Periksa penyimpanan lalu coba lagi.");
    } finally {
      setIsExporting(false);
    }
  };

  const completeOrder = (method, received) => {
    const order = {
      id: `RX-${Date.now()}`,
      number: String(store.orders.length + 1).padStart(3, "0"),
      createdAt: new Date().toISOString(),
      shiftStartedAt: store.shiftStartedAt,
      shiftEmployees: store.shiftEmployees || [],
      kind: orderKind,
      label: guestLabel.trim(),
      items: cart,
      gross: totals.gross,
      discount: totals.discount,
      subtotal: totals.subtotal,
      tax: totals.tax,
      total: totals.total,
      paymentMethod: method,
      received,
      change: method === "Tunai" ? received - totals.total : 0,
      printStatus: "Belum dicetak",
    };
    setStore((current) => ({ ...current, orders: [order, ...current.orders] }));
    setCart([]);
    setGuestLabel("");
    setModal({ type: "receipt", order });
    setMobileCartOpen(false);
  };

  const closeShift = (physicalCash, note, employeeNames) => {
    const difference = physicalCash - expectedCash;
    const shift = {
      id: Date.now(),
      startedAt: store.shiftStartedAt,
      endedAt: new Date().toISOString(),
      openingCash: store.openingCash,
      expectedCash,
      physicalCash,
      difference,
      note,
      employees: employeeNames?.length
        ? employeeNames
        : store.shiftEmployees || [],
      orderCount: store.orders.filter(
        (order) => order.shiftStartedAt === store.shiftStartedAt,
      ).length,
    };
    setStore((current) => ({
      ...current,
      shifts: [shift, ...current.shifts],
      shiftOpen: false,
      shiftStartedAt: null,
      openingCash: 0,
      shiftEmployees: [],
    }));
    setModal(null);
    notify("Shift ditutup. Rekap kas tersimpan.");
  };

  const toggleProduct = (id) => {
    setStore((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === id
          ? { ...product, available: !product.available }
          : product,
      ),
    }));
  };

  const saveMenuDiscounts = () => {
    if (!Object.keys(discountDrafts).length) return;
    setStore((current) => ({
      ...current,
      products: current.products.map((product) => {
        if (!Object.prototype.hasOwnProperty.call(discountDrafts, product.id)) {
          return product;
        }
        const value = Number(discountDrafts[product.id]) || 0;
        return {
          ...product,
          discount: Math.min(100, Math.max(0, Math.round(value))),
        };
      }),
    }));
    setDiscountDrafts({});
    notify("Diskon menu berhasil disimpan.");
  };

  const addProduct = (product) => {
    const nextStore = {
      ...store,
      products: [product, ...store.products],
    };
    try {
      localStorage.setItem("rexa-pos", JSON.stringify(nextStore));
    } catch (error) {
      if (
        error instanceof DOMException &&
        (error.name === "QuotaExceededError" || error.code === 22)
      ) {
        notify("Penyimpanan browser penuh. Menu belum tersimpan.");
        return;
      }
      throw error;
    }
    setStore(nextStore);
    setModal(null);
    setCategory("Semua");
    notify("Menu baru berhasil ditambahkan.");
  };

  const saveSettings = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStore((current) => ({
      ...current,
      outletName: String(data.get("outletName")).trim() || current.outletName,
      outletAddress: String(data.get("outletAddress")).trim(),
      taxRate: Math.min(100, Math.max(0, Number(data.get("taxRate")) || 0)),
      receiptNote: String(data.get("receiptNote")).trim(),
    }));
    notify("Pengaturan outlet tersimpan.");
  };

  const orderNumber = String(store.orders.length + 1).padStart(3, "0");

  return (
    <div className={`app-shell ${mobileCartOpen ? "cart-is-open" : ""}`}>
      <aside className={`sidebar ${isNavOpen ? "nav-is-open" : ""}`}>
        <a
          className="brand"
          href="#kasir"
          onClick={(event) => {
            event.preventDefault();
            setView("kasir");
          }}
        >
          <span className="brand-emblem">r.</span>
          <span className="brand-name">
            {store.outletName}
            <small>CAFE & ROASTERY</small>
          </span>
        </a>
        <div className="sidebar-label">Ruang kerja</div>
        <nav className="primary-nav" aria-label="Navigasi utama">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-link ${activeView === id ? "is-active" : ""}`}
              onClick={() => setView(id)}
              aria-current={activeView === id ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {id === "kasir" && cart.length > 0 && (
                <span className="nav-count">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            type="button"
            className={`shift-control ${store.shiftOpen ? "shift-active" : ""}`}
            onClick={() =>
              setModal({ type: store.shiftOpen ? "close-shift" : "open-shift" })
            }
          >
            <span className="shift-control-icon">
              <Wallet size={18} />
            </span>
            <span>
              <strong>
                {store.shiftOpen ? "Shift berjalan" : "Shift belum dibuka"}
              </strong>
              <small>
                {store.shiftOpen
                  ? (store.shiftEmployees || []).join(" & ") || "Kas tercatat"
                  : "Mulai sebelum transaksi"}
              </small>
            </span>
            <ChevronRight size={16} />
          </button>
          <div className="sidebar-footer">
            <button
              type="button"
              className="help-link"
              onClick={() => setModal({ type: "help" })}
            >
              <CircleHelp size={17} />
              <span>Pusat bantuan</span>
            </button>
            <div className="account-row">
              <span className="account-avatar">K</span>
              <span className="account-copy">
                <strong>Kasir</strong>
                <small>Rexa Cafe</small>
              </span>
              <IconButton
                label="Menu akun kasir"
                className="account-menu-button"
                onClick={() => setModal({ type: "account" })}
              >
                <MoreHorizontal size={19} />
              </IconButton>
            </div>
          </div>
        </div>
      </aside>

      {isNavOpen && (
        <button
          className="mobile-scrim"
          type="button"
          aria-label="Tutup navigasi"
          onClick={() => setIsNavOpen(false)}
        />
      )}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <IconButton
              label="Buka navigasi"
              className="mobile-menu-button"
              onClick={() => setIsNavOpen(true)}
            >
              <MenuIcon size={20} />
            </IconButton>
            <span className="breadcrumb">
              {store.outletName}
              <ChevronRight size={14} />
              <strong>
                {navigation.find((item) => item.id === activeView)?.label}
              </strong>
            </span>
          </div>
          <div className="topbar-actions">
            <span className="today-date">
              <span className="today-dot" />
              {new Intl.DateTimeFormat("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
              }).format(new Date())}
            </span>
            <IconButton
              label="Notifikasi"
              className="notification-button"
              onClick={() => setModal({ type: "notifications" })}
            >
              <Bell size={18} />
            </IconButton>
            <button
              type="button"
              className="profile-button"
              onClick={() =>
                setModal({
                  type: store.shiftOpen ? "close-shift" : "open-shift",
                })
              }
            >
              <span className="profile-avatar">K</span>
              <span className="profile-name">
                {store.shiftOpen && store.shiftEmployees?.length
                  ? store.shiftEmployees.join(" & ")
                  : "Kasir bertugas"}
              </span>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        {activeView === "kasir" && (
          <div className="pos-page">
            <div className="page-heading">
              <div>
                <p className="page-kicker">
                  {new Intl.DateTimeFormat("id-ID", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date())}
                </p>
                <h1>Pesanan baru</h1>
                <p className="page-subtitle">
                  Pilih menu, lalu siapkan pesanan pelanggan.
                </p>
              </div>
              <div className={`shift-pill ${store.shiftOpen ? "is-open" : ""}`}>
                <span />
                {store.shiftOpen ? "Shift aktif" : "Shift belum dimulai"}
                <button
                  type="button"
                  onClick={() =>
                    setModal({
                      type: store.shiftOpen ? "close-shift" : "open-shift",
                    })
                  }
                >
                  {store.shiftOpen ? "Tutup shift" : "Buka shift"}
                </button>
              </div>
            </div>
            <div className="pos-columns">
              <section className="catalog" aria-label="Katalog menu">
                <div className="catalog-tools">
                  <div className="catalog-title">
                    <div>
                      <h2>Menu kafe</h2>
                      <p>{visibleProducts.length} pilihan tersedia</p>
                    </div>
                    <button
                      className="filter-button"
                      type="button"
                      onClick={() => setView("menu")}
                    >
                      <SlidersHorizontal size={16} />
                      <span>Atur menu</span>
                    </button>
                  </div>
                  <div className="catalog-filter-row">
                    <div
                      className="category-list"
                      role="tablist"
                      aria-label="Kategori menu"
                    >
                      {categories.map((item) => (
                        <button
                          key={item}
                          type="button"
                          role="tab"
                          aria-selected={category === item}
                          className={category === item ? "selected" : ""}
                          onClick={() => setCategory(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                    <label className="search-field">
                      <Search size={17} />
                      <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Cari menu..."
                        aria-label="Cari menu"
                      />
                      {search && (
                        <button
                          type="button"
                          onClick={() => setSearch("")}
                          aria-label="Hapus pencarian"
                        >
                          <X size={15} />
                        </button>
                      )}
                    </label>
                  </div>
                </div>
                <div className="product-grid">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAdd={beginAdd}
                    />
                  ))}
                  {!visibleProducts.length && (
                    <div className="catalog-empty">
                      <Search size={22} />
                      <strong>Menu tidak ditemukan</strong>
                      <span>Coba kata kunci atau kategori lain.</span>
                    </div>
                  )}
                </div>
                <p className="catalog-footnote">
                  Harga dalam rupiah · Pajak {store.taxRate}% dihitung otomatis
                </p>
              </section>

              <aside className="order-panel" aria-label="Rincian pesanan">
                <div className="order-panel-heading">
                  <div>
                    <p className="eyebrow">Pesanan aktif</p>
                    <h2>#{orderNumber}</h2>
                  </div>
                  {cart.length > 0 && (
                    <button
                      className="clear-order"
                      type="button"
                      onClick={() => setCart([])}
                    >
                      <Trash2 size={15} />
                      <span>Kosongkan</span>
                    </button>
                  )}
                </div>
                <div className="order-details">
                  <div
                    className="order-type-switch"
                    role="group"
                    aria-label="Jenis pesanan"
                  >
                    {["Makan di tempat", "Bawa pulang"].map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        className={orderKind === kind ? "chosen" : ""}
                        onClick={() => setOrderKind(kind)}
                      >
                        {kind}
                      </button>
                    ))}
                  </div>
                  <label className="guest-field">
                    <Users size={15} />
                    <input
                      value={guestLabel}
                      onChange={(event) => setGuestLabel(event.target.value)}
                      placeholder="Nama pemesan (opsional)"
                      aria-label="Nama pemesan"
                      maxLength={60}
                    />
                  </label>
                </div>
                <div className="order-lines">
                  {cart.length === 0 ? (
                    <EmptyCart
                      onBrowse={() =>
                        document
                          .querySelector(".catalog")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    />
                  ) : (
                    cart.map((item) => {
                      const lineBeforeDiscount =
                        (item.price + item.addOn) * item.quantity;
                      const lineTotal =
                        lineBeforeDiscount -
                        Math.round((lineBeforeDiscount * item.discount) / 100);
                      return (
                        <article className="order-line" key={item.key}>
                          <div className="line-main">
                            <div className="line-title">
                              <strong>{item.name}</strong>
                              <span>{money(item.price + item.addOn)}</span>
                            </div>
                            <small>
                              {item.variant}
                              {item.note && ` · ${item.note}`}
                            </small>
                            <div className="line-controls">
                              <div className="quantity-control">
                                <button
                                  type="button"
                                  aria-label={`Kurangi ${item.name}`}
                                  onClick={() => adjustQuantity(item.key, -1)}
                                >
                                  <Minus size={13} />
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                  type="button"
                                  aria-label={`Tambah ${item.name}`}
                                  onClick={() => adjustQuantity(item.key, 1)}
                                >
                                  <Plus size={13} />
                                </button>
                              </div>
                              <button
                                type="button"
                                className="discount-button"
                                onClick={() =>
                                  setModal({ type: "discount", item })
                                }
                              >
                                {item.discount
                                  ? `Diskon ${item.discount}%`
                                  : "Tambah diskon"}
                              </button>
                            </div>
                          </div>
                          <strong className="line-total">
                            {money(lineTotal)}
                          </strong>
                        </article>
                      );
                    })
                  )}
                </div>
                <div className="order-summary">
                  {totals.discount > 0 && (
                    <div className="summary-row">
                      <span>Subtotal kotor</span>
                      <span>{money(totals.gross)}</span>
                    </div>
                  )}
                  {totals.discount > 0 && (
                    <div className="summary-row discount-row">
                      <span>Diskon</span>
                      <span>−{money(totals.discount)}</span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{money(totals.subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>
                      PBJT <small>{store.taxRate}%</small>
                    </span>
                    <span>{money(totals.tax)}</span>
                  </div>
                  <div className="summary-total">
                    <span>Total pembayaran</span>
                    <strong>{money(totals.total)}</strong>
                  </div>
                  <button
                    className="checkout-button"
                    type="button"
                    disabled={!cart.length || !store.shiftOpen}
                    onClick={() => setModal({ type: "payment" })}
                  >
                    <span>
                      <CreditCard size={17} />
                      Lanjut ke pembayaran
                    </span>
                    <ArrowRight size={17} />
                  </button>
                  {!store.shiftOpen && (
                    <p className="checkout-hint">
                      Buka shift sebelum menerima pembayaran.
                    </p>
                  )}
                  <p className="payment-note">
                    <Check size={14} /> Tunai dan QRIS tersedia
                  </p>
                </div>
              </aside>
            </div>
          </div>
        )}

        {activeView === "laporan" && (
          <section className="content-page">
            <div className="page-heading report-page-heading">
              <div>
                <p className="page-kicker">Ringkasan usaha</p>
                <h1>Laporan penjualan</h1>
                <p className="page-subtitle">
                  Rangkuman transaksi untuk {reportRange.label}
                  {reportEmployee !== "all"
                    ? ` · Petugas shift: ${reportEmployee}`
                    : ""}
                  . Rentang waktu ini juga digunakan saat ekspor Excel.
                </p>
              </div>
              <div className="report-toolbar">
                <div className="report-filters">
                  <label className="report-filter-label">
                    Rentang waktu laporan & Excel
                    <select
                      value={reportPeriod}
                      onChange={(event) => setReportPeriod(event.target.value)}
                    >
                      <option value="today">Hari ini</option>
                      <option value="yesterday">Kemarin</option>
                      <option value="this-month">Bulan ini</option>
                      <option value="month">Pilih bulan</option>
                      <option value="custom">Rentang tanggal</option>
                      <option value="all">Semua data</option>
                    </select>
                  </label>
                  <label className="report-filter-label">
                    Petugas shift
                    <select
                      value={reportEmployee}
                      onChange={(event) =>
                        setReportEmployee(event.target.value)
                      }
                    >
                      <option value="all">Semua petugas</option>
                      {reportEmployees.map((employee) => (
                        <option key={employee} value={employee}>
                          {employee}
                        </option>
                      ))}
                    </select>
                  </label>
                  {reportPeriod === "month" && (
                    <label className="report-filter-label">
                      Bulan
                      <input
                        type="month"
                        value={reportMonth}
                        onChange={(event) =>
                          event.target.value && setReportMonth(event.target.value)
                        }
                      />
                    </label>
                  )}
                  {reportPeriod === "custom" && (
                    <div className="report-date-range">
                      <label className="report-filter-label">
                        Dari
                        <input
                          type="date"
                          value={reportStartDate}
                          max={reportEndDate}
                          onChange={(event) => {
                            const value = event.target.value;
                            if (!value) return;
                            setReportStartDate(value);
                            if (value > reportEndDate) setReportEndDate(value);
                          }}
                        />
                      </label>
                      <label className="report-filter-label">
                        Sampai
                        <input
                          type="date"
                          value={reportEndDate}
                          min={reportStartDate}
                          onChange={(event) => {
                            const value = event.target.value;
                            if (!value) return;
                            setReportEndDate(value);
                            if (value < reportStartDate) {
                              setReportStartDate(value);
                            }
                          }}
                        />
                      </label>
                    </div>
                  )}
                </div>
                <button
                  className="export-button"
                  type="button"
                  onClick={exportReport}
                  disabled={isExporting}
                >
                  <Download size={15} />
                  {isExporting ? "Menyiapkan..." : "Ekspor Excel"}
                </button>
              </div>
            </div>
            <div className="report-stats">
              <article className="report-stat report-stat-primary">
                <span>Penjualan kotor</span>
                <strong>{money(reportStats.gross)}</strong>
                <small>Sebelum diskon</small>
              </article>
              <article className="report-stat">
                <span>Diskon diberikan</span>
                <strong>{money(reportStats.discounts)}</strong>
                <small>Diskon per item</small>
              </article>
              <article className="report-stat">
                <span>Penjualan bersih</span>
                <strong>{money(reportStats.net)}</strong>
                <small>Sebelum pajak</small>
              </article>
              <article className="report-stat">
                <span>Pajak terkumpul</span>
                <strong>{money(reportStats.tax)}</strong>
                <small>PBJT</small>
              </article>
              <article className="report-stat">
                <span>Jumlah transaksi</span>
                <strong>{reportOrders.length}</strong>
                <small>Transaksi lunas</small>
              </article>
              <article className="report-stat">
                <span>Rata-rata transaksi</span>
                <strong>{money(reportStats.average)}</strong>
                <small>Per transaksi</small>
              </article>
            </div>
            <div className="report-panels">
              <section className="report-panel">
                <header>
                  <div>
                    <h2>Metode pembayaran</h2>
                    <p>Nilai sesuai periode terpilih</p>
                  </div>
                  <CreditCard size={18} />
                </header>
                <div className="payment-breakdown">
                  <div>
                    <span className="payment-icon cash-icon">
                      <Wallet size={17} />
                    </span>
                    <span className="breakdown-copy">
                      <strong>Tunai</strong>
                      <small>
                        {
                          reportOrders.filter(
                            (order) => order.paymentMethod === "Tunai",
                          ).length
                        }{" "}
                        transaksi
                      </small>
                    </span>
                    <strong>{money(reportStats.cash)}</strong>
                  </div>
                  <div>
                    <span className="payment-icon qris-icon">
                      <ShoppingBag size={17} />
                    </span>
                    <span className="breakdown-copy">
                      <strong>QRIS</strong>
                      <small>
                        {
                          reportOrders.filter(
                            (order) => order.paymentMethod === "QRIS",
                          ).length
                        }{" "}
                        transaksi
                      </small>
                    </span>
                    <strong>{money(reportStats.qris)}</strong>
                  </div>
                </div>
                <div className="payment-total">
                  <span>Total diterima</span>
                  <strong>{money(reportStats.total)}</strong>
                </div>
              </section>
              <section className="report-panel transactions-panel">
                <header>
                  <div>
                    <h2>Daftar transaksi</h2>
                    <p>Rincian pembayaran yang sudah lunas</p>
                  </div>
                  <FileText size={18} />
                </header>
                {reportOrders.length ? (
                  <div className="transaction-list">
                    {reportOrders.map((order) => (
                      <button
                        type="button"
                        className="transaction-row"
                        key={order.id}
                        onClick={() => setModal({ type: "receipt", order })}
                      >
                        <span className="transaction-mark">
                          <Coffee size={16} />
                        </span>
                        <span className="transaction-description">
                          <strong>Pesanan #{order.number}</strong>
                          <small>
                            {new Date(order.createdAt).toLocaleTimeString(
                              "id-ID",
                              { hour: "2-digit", minute: "2-digit" },
                            )}{" "}
                            · {order.paymentMethod}
                            {employeeNamesForOrder(order)
                              ? ` · Shift: ${employeeNamesForOrder(order)}`
                              : ""}
                          </small>
                        </span>
                        <strong>{money(order.total)}</strong>
                        <ChevronRight size={15} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="report-empty">
                    <span className="report-empty-icon">
                      <FileText size={21} />
                    </span>
                    <strong>Tidak ada transaksi pada periode ini</strong>
                    <p>Ubah filter periode atau periksa transaksi yang tersimpan.</p>
                    <button
                      className="text-button"
                      type="button"
                      onClick={() => setView("kasir")}
                    >
                      Buat pesanan <ArrowRight size={15} />
                    </button>
                  </div>
                )}
              </section>
            </div>
            <section className="report-panel product-report-panel">
              <header>
                <div>
                  <h2>Penjualan per menu</h2>
                  <p>Diurutkan dari penjualan bersih tertinggi</p>
                </div>
                <Package size={18} />
              </header>
              {menuStats.length ? (
                <div className="product-report-list">
                  {menuStats.map((item) => (
                    <div className="product-report-row" key={item.name}>
                      <span className="product-report-copy">
                        <strong>{item.name}</strong>
                        <small>
                          {item.quantity} terjual · Kotor {money(item.gross)} ·
                          Diskon {money(item.discount)}
                        </small>
                      </span>
                      <strong>{money(item.net)}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="product-report-empty">
                  Belum ada menu terjual pada periode ini.
                </p>
              )}
            </section>
          </section>
        )}

        {activeView === "menu" && (
          <section className="content-page">
            <div className="page-heading">
              <div>
                <p className="page-kicker">Katalog outlet</p>
                <h1>Menu dan ketersediaan</h1>
                <p className="page-subtitle">
                  Atur menu yang terlihat di layar kasir.
                </p>
              </div>
              <div className="menu-page-actions">
                <span className="menu-count">
                  <Package size={16} />
                  {store.products.length} menu
                </span>
                <button
                  className="primary-action add-menu-button"
                  type="button"
                  onClick={() => setModal({ type: "new-product" })}
                >
                  <Plus size={16} />
                  Tambah menu
                </button>
              </div>
            </div>
            <div className="management-category-bar">
              <div
                className="category-list"
                role="tablist"
                aria-label="Filter kelompok menu"
              >
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={managementCategory === item}
                    className={managementCategory === item ? "selected" : ""}
                    onClick={() => setManagementCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <span className="management-filter-count">
                {managementProducts.length} dari {store.products.length} menu
              </span>
            </div>
            {managementProducts.length ? (
              <div className="management-list">
                {managementProducts.map((product) => (
                  <article className="management-row" key={product.id}>
                    <img src={productImageUrl(product.image, 180)} alt="" />
                    <span className="management-product">
                      <strong>{product.name}</strong>
                      <small>
                        {product.category} · {money(product.price)}
                      </small>
                    </span>
                    <span
                      className={`availability ${product.available ? "available" : ""}`}
                    >
                      {product.available ? "Tersedia" : "Habis"}
                    </span>
                    <button
                      className={`availability-toggle ${product.available ? "on" : ""}`}
                      type="button"
                      role="switch"
                      aria-checked={product.available}
                      aria-label={`${product.available ? "Tandai habis" : "Tandai tersedia"}: ${product.name}`}
                      onClick={() => toggleProduct(product.id)}
                    >
                      <span />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="menu-empty-state">
                <strong>Belum ada menu {managementCategory.toLowerCase()}.</strong>
                <p>Tambahkan menu baru dan pilih kelompok ini.</p>
                <button
                  className="primary-action"
                  type="button"
                  onClick={() => setModal({ type: "new-product" })}
                >
                  <Plus size={15} /> Tambah menu
                </button>
              </div>
            )}
          </section>
        )}

        {activeView === "diskon" && (
          <section className="content-page">
            <div className="page-heading">
              <div>
                <p className="page-kicker">Promosi outlet</p>
                <h1>Diskon menu</h1>
                <p className="page-subtitle">
                  Atur persentase diskon; harga promo otomatis diterapkan pada
                  pesanan berikutnya.
                </p>
              </div>
              <span className="menu-count">
                <Percent size={16} />
                {store.products.filter((product) => product.discount > 0).length}{" "}
                menu promo
              </span>
            </div>
            <section className="discount-settings-card">
              <header>
                <div>
                  <h2>Diskon per menu</h2>
                  <p>
                    Masukkan 0 untuk menonaktifkan diskon. Diskon berlaku untuk
                    pesanan baru setelah disimpan.
                  </p>
                </div>
              </header>
              <div className="management-category-bar">
                <div
                  className="category-list"
                  role="tablist"
                  aria-label="Filter kategori diskon"
                >
                  {categories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={discountCategory === item}
                      className={discountCategory === item ? "selected" : ""}
                      onClick={() => setDiscountCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <span className="management-filter-count">
                  {discountProducts.length} dari {store.products.length} menu
                </span>
              </div>
              <div className="discount-settings-list">
                {discountProducts.map((product) => {
                  const rawDiscount =
                    discountDrafts[product.id] ?? product.discount ?? 0;
                  const previewDiscount = Math.min(
                    100,
                    Math.max(0, Number(rawDiscount) || 0),
                  );
                  return (
                    <div className="discount-settings-row" key={product.id}>
                      <img
                        src={productImageUrl(product.image, 180)}
                        alt=""
                      />
                      <span className="discount-menu-copy">
                        <strong>{product.name}</strong>
                        <small>Harga normal {money(product.price)}</small>
                        {previewDiscount > 0 && (
                          <small className="discount-preview-price">
                            Harga promo{" "}
                            {money(
                              Math.round(
                                product.price * (1 - previewDiscount / 100),
                              ),
                            )}
                          </small>
                        )}
                      </span>
                      <label className="discount-entry-label">
                        Diskon
                        <span className="percent-entry">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            value={rawDiscount}
                            aria-label={`Persentase diskon ${product.name}`}
                            onChange={(event) =>
                              setDiscountDrafts((drafts) => ({
                                ...drafts,
                                [product.id]: event.target.value,
                              }))
                            }
                          />
                          <span>%</span>
                        </span>
                      </label>
                    </div>
                  );
                })}
              </div>
              <div className="settings-actions discount-settings-actions">
                <span>
                  Harga normal tetap tercantum di struk bersama potongan
                  diskonnya.
                </span>
                <button
                  className="primary-action"
                  type="button"
                  disabled={!Object.keys(discountDrafts).length}
                  onClick={saveMenuDiscounts}
                >
                  Simpan diskon <ArrowRight size={16} />
                </button>
              </div>
            </section>
          </section>
        )}

        {activeView === "pengaturan" && (
          <section className="content-page">
            <div className="page-heading">
              <div>
                <p className="page-kicker">Preferensi outlet</p>
                <h1>Pengaturan</h1>
                <p className="page-subtitle">
                  Atur informasi yang tercetak pada struk dan perhitungan pajak.
                </p>
              </div>
              <span className="menu-count">
                <Store size={16} />
                Outlet
              </span>
            </div>
            <form className="settings-form" onSubmit={saveSettings}>
              <section className="settings-section">
                <header>
                  <span className="settings-icon">
                    <Store size={18} />
                  </span>
                  <div>
                    <h2>Informasi outlet</h2>
                    <p>Nama yang tampil di kasir dan struk.</p>
                  </div>
                </header>
                <label>
                  Nama outlet
                  <input
                    name="outletName"
                    defaultValue={store.outletName}
                    required
                  />
                </label>
                <label>
                  Alamat outlet
                  <textarea
                    name="outletAddress"
                    defaultValue={store.outletAddress}
                    rows={2}
                    placeholder="Masukkan alamat outlet"
                  />
                </label>
              </section>
              <section className="settings-section">
                <header>
                  <span className="settings-icon">
                    <FileText size={18} />
                  </span>
                  <div>
                    <h2>Pajak dan struk</h2>
                    <p>Tarif PBJT dan catatan di bagian bawah struk.</p>
                  </div>
                </header>
                <label>
                  Tarif PBJT
                  <input
                    name="taxRate"
                    type="number"
                    min="0"
                    max="100"
                    defaultValue={store.taxRate}
                    required
                  />
                  <small className="field-note">
                    Persentase pajak diterapkan setelah diskon.
                  </small>
                </label>
                <label>
                  Catatan struk
                  <textarea
                    name="receiptNote"
                    defaultValue={store.receiptNote}
                    rows={2}
                    placeholder="Catatan singkat untuk pelanggan"
                  />
                </label>
              </section>
              <div className="settings-actions">
                <span>Perubahan hanya berlaku untuk pesanan berikutnya.</span>
                <button className="primary-action" type="submit">
                  Simpan pengaturan <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      <nav className="mobile-bottom-nav" aria-label="Navigasi bawah">
        {navigation.slice(0, 3).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={activeView === id ? "active" : ""}
            onClick={() => setView(id)}
          >
            <Icon size={19} />
            <span>{label}</span>
          </button>
        ))}
        <button
          type="button"
          className={mobileCartOpen ? "active" : ""}
          onClick={() => setMobileCartOpen((open) => !open)}
        >
          <ShoppingBasket size={19} />
          <span>
            Pesanan
            {cart.length
              ? ` · ${cart.reduce((sum, item) => sum + item.quantity, 0)}`
              : ""}
          </span>
        </button>
      </nav>

      {modal?.type === "variant" && (
        <VariantModal
          product={modal.product}
          onClose={() => setModal(null)}
          onAdd={(variant, addOn, quantity, note) => {
            addToCart(modal.product, variant, addOn, quantity, note);
            setModal(null);
          }}
        />
      )}
      {modal?.type === "new-product" && (
        <NewProductModal
          onClose={() => setModal(null)}
          onSave={addProduct}
        />
      )}
      {modal?.type === "payment" && (
        <PaymentModal
          total={totals.total}
          onClose={() => setModal(null)}
          onPay={completeOrder}
        />
      )}
      {modal?.type === "discount" && (
        <DiscountModal
          item={modal.item}
          onClose={() => setModal(null)}
          onSave={(discount) => {
            updateCartItem(modal.item.key, { discount });
            setModal(null);
          }}
        />
      )}
      {modal?.type === "open-shift" && (
        <ShiftModal
          mode="open"
          onClose={() => setModal(null)}
          onConfirm={(openingCash, _note, employeeNames) =>
            openShift(openingCash, employeeNames)
          }
          expectedCash={0}
        />
      )}
      {modal?.type === "close-shift" && (
        <ShiftModal
          mode="close"
          onClose={() => setModal(null)}
          onConfirm={closeShift}
          expectedCash={expectedCash}
          employees={store.shiftEmployees || []}
        />
      )}
      {modal?.type === "receipt" && (
        <ReceiptModal
          order={modal.order}
          outletName={store.outletName}
          note={store.receiptNote}
          shiftEmployeeName={employeeNamesForOrder(modal.order)}
          onClose={() => setModal(null)}
          onPrint={() => {
            window.print();
            setToast("Dialog cetak struk dibuka.");
          }}
        />
      )}
      {toast && (
        <div className="toast-message" role="status">
          <Check size={17} />
          {toast}
        </div>
      )}
      {modal?.type === "notifications" && (
        <NotificationModal
          store={store}
          cart={cart}
          orderCount={store.orders.length}
          onClose={() => setModal(null)}
          onOpenShift={() => setModal({ type: "open-shift" })}
        />
      )}
      {modal?.type === "help" && (
        <HelpModal onClose={() => setModal(null)} />
      )}
      {modal?.type === "account" && (
        <AccountModal
          outletName={store.outletName}
          store={store}
          onClose={() => setModal(null)}
          onLock={lockApplication}
        />
      )}
    </div>
  );
}

function VariantModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState("Reguler");
  const [addOn, setAddOn] = useState(0);
  const [sweetness, setSweetness] = useState("Normal");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const sizeAddOn = product.variants && size === "Besar" ? 6000 : 0;
  const total = (product.price + sizeAddOn + addOn) * quantity;
  return (
    <Modal
      title={product.name}
      eyebrow="Atur sebelum ditambahkan"
      onClose={onClose}
      className="variant-modal"
    >
      <p className="modal-description">{product.description}</p>
      {product.variants && (
        <fieldset className="choice-group">
          <legend>
            Ukuran <span>Opsional</span>
          </legend>
          {[
            ["Reguler", 0],
            ["Besar", 6000],
          ].map(([label, price]) => (
            <button
              key={label}
              className={`choice-option ${size === label ? "is-selected" : ""}`}
              type="button"
              onClick={() => setSize(label)}
            >
              <span>
                <strong>{label}</strong>
                <small>
                  {price ? `Tambah ${money(price)}` : "Ukuran standar"}
                </small>
              </span>
              <i>{size === label && <Check size={14} />}</i>
            </button>
          ))}
        </fieldset>
      )}
      {product.category === "Minuman" && (
        <fieldset className="choice-group">
          <legend>
            Level gula <span>Opsional</span>
          </legend>
          {["Normal", "Kurangi", "Tanpa gula"].map((level) => (
            <button
              key={level}
              className={`choice-option ${sweetness === level ? "is-selected" : ""}`}
              type="button"
              onClick={() => setSweetness(level)}
            >
              <span>
                <strong>{level}</strong>
              </span>
              <i>{sweetness === level && <Check size={14} />}</i>
            </button>
          ))}
        </fieldset>
      )}
      {product.variants && (
        <fieldset className="choice-group">
          <legend>
            Tambahan <span>Opsional</span>
          </legend>
          {[
            ["Tanpa tambahan", 0],
            ["Espresso shot", 8000],
          ].map(([label, price]) => (
            <button
              key={label}
              className={`choice-option ${addOn === price ? "is-selected" : ""}`}
              type="button"
              onClick={() => setAddOn(price)}
            >
              <span>
                <strong>{label}</strong>
                <small>{price ? `Tambah ${money(price)}` : " "}</small>
              </span>
              <i>{addOn === price && <Check size={14} />}</i>
            </button>
          ))}
        </fieldset>
      )}
      <div className="customize-quantity">
        <strong>Jumlah</strong>
        <div className="quantity-control">
          <button
            type="button"
            aria-label="Kurangi jumlah"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          >
            <Minus size={13} />
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label="Tambah jumlah"
            onClick={() => setQuantity((current) => current + 1)}
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
      <label className="modal-label">
        Catatan pesanan <span>Opsional</span>
        <input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Contoh: es dipisah"
          maxLength={60}
        />
      </label>
      <button
        className="primary-action modal-primary"
        type="button"
        onClick={() => {
          const options = [];
          if (product.variants) options.push(size);
          if (product.category === "Minuman") options.push(`Gula ${sweetness}`);
          if (addOn) options.push("Espresso shot");
          onAdd(
            options.join(" · ") || "Reguler",
            sizeAddOn + addOn,
            quantity,
            note.trim(),
          );
        }}
      >
        Tambah ke pesanan <span>{money(total)}</span>
      </button>
    </Modal>
  );
}

function PaymentModal({ total, onClose, onPay }) {
  const [method, setMethod] = useState("Tunai");
  const [received, setReceived] = useState("");
  const amount = Number(String(received).replace(/\D/g, "")) || 0;
  const due = method === "Tunai" ? amount >= total : true;
  const setQuickCash = (value) =>
    setReceived(String(value === "pas" ? total : value));
  return (
    <Modal
      title="Pembayaran"
      eyebrow="Satu langkah lagi"
      onClose={onClose}
      className="payment-modal"
    >
      <div className="payment-total-card">
        <span>Total yang harus dibayar</span>
        <strong>{money(total)}</strong>
      </div>
      <div
        className="payment-options"
        role="group"
        aria-label="Metode pembayaran"
      >
        {["Tunai", "QRIS"].map((item) => (
          <button
            key={item}
            type="button"
            className={method === item ? "selected" : ""}
            onClick={() => setMethod(item)}
          >
            {item === "Tunai" ? (
              <Wallet size={18} />
            ) : (
              <ShoppingBag size={18} />
            )}
            <span>{item}</span>
            {method === item && <Check size={16} />}
          </button>
        ))}
      </div>
      {method === "Tunai" ? (
        <div className="cash-entry">
          <label className="modal-label">
            Uang diterima
            <div className="money-input">
              <span>Rp</span>
              <input
                inputMode="numeric"
                value={received}
                onChange={(event) =>
                  setReceived(event.target.value.replace(/\D/g, ""))
                }
                placeholder="0"
                autoFocus
              />
            </div>
          </label>
          <div className="quick-amounts">
            <button type="button" onClick={() => setQuickCash("pas")}>
              Uang pas
            </button>
            <button type="button" onClick={() => setQuickCash(50000)}>
              Rp50.000
            </button>
            <button type="button" onClick={() => setQuickCash(100000)}>
              Rp100.000
            </button>
          </div>
          <div className="change-due">
            <span>Kembalian</span>
            <strong>{money(Math.max(0, amount - total))}</strong>
          </div>
        </div>
      ) : (
        <div className="qris-confirmation">
          <span className="qris-mark">QRIS</span>
          <div>
            <strong>Terima pembayaran QRIS</strong>
            <p>
              Pastikan notifikasi lunas terlihat di aplikasi merchant sebelum
              mengonfirmasi.
            </p>
          </div>
        </div>
      )}
      <button
        className="primary-action modal-primary"
        type="button"
        disabled={!due}
        onClick={() => onPay(method, method === "Tunai" ? amount : total)}
      >
        {method === "Tunai" ? "Konfirmasi pembayaran" : "Konfirmasi QRIS lunas"}{" "}
        <ArrowRight size={16} />
      </button>
      <p className="modal-footnote">Pembayaran tersimpan pada perangkat ini.</p>
    </Modal>
  );
}

function DiscountModal({ item, onClose, onSave }) {
  const [discount, setDiscount] = useState(item.discount || 0);
  return (
    <Modal
      title="Diskon item"
      eyebrow={item.name}
      onClose={onClose}
      className="small-modal"
    >
      <p className="modal-description">
        Persentase diskon berlaku untuk semua jumlah pada baris ini.
      </p>
      <label className="modal-label">
        Persentase diskon
        <div className="percent-entry">
          <input
            type="number"
            min="0"
            max="100"
            value={discount}
            onChange={(event) =>
              setDiscount(
                Math.min(100, Math.max(0, Number(event.target.value) || 0)),
              )
            }
          />
          <span>%</span>
        </div>
      </label>
      <button
        className="primary-action modal-primary"
        type="button"
        onClick={() => onSave(discount)}
      >
        Terapkan diskon <ArrowRight size={16} />
      </button>
    </Modal>
  );
}

function ShiftModal({
  mode,
  onClose,
  onConfirm,
  expectedCash,
  employees = [],
}) {
  const [cash, setCash] = useState("");
  const [note, setNote] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [confirming, setConfirming] = useState(false);
  const hasCountedCash = cash.trim() !== "";
  const physicalCash = Number(String(cash).replace(/\D/g, "")) || 0;
  const difference = physicalCash - expectedCash;
  const needsEmployeeName = mode === "open" || employees.length === 0;
  const assignedEmployees =
    needsEmployeeName
      ? employeeName.trim()
        ? [employeeName.trim()]
        : []
      : employees;
  const canSubmit =
    hasCountedCash &&
    (!needsEmployeeName || employeeName.trim().length > 0) &&
    (mode === "open" || difference === 0 || note.trim().length > 0);

  return (
    <Modal
      title={mode === "open" ? "Mulai shift" : "Tutup shift"}
      eyebrow="Pencatatan kas"
      onClose={onClose}
      className="small-modal"
    >
      {!confirming ? (
        <>
          <p className="modal-description">
            {mode === "open"
              ? "Catat petugas dan modal awal laci sebelum transaksi dimulai."
              : "Hitung uang fisik terlebih dahulu. Angka kas sistem hanya menjadi pembanding."}
          </p>
          {needsEmployeeName && (
            <label className="modal-label">
              Nama petugas yang membuka shift
              <input
                value={employeeName}
                onChange={(event) => setEmployeeName(event.target.value)}
                maxLength={40}
                placeholder="Masukkan nama petugas"
                autoFocus
              />
            </label>
          )}
          {mode === "close" && hasCountedCash && (
            <div className="expected-cash">
              <span>Kas seharusnya</span>
              <strong>{money(expectedCash)}</strong>
            </div>
          )}
          <label className="modal-label">
            {mode === "open" ? "Modal kas awal" : "Kas fisik"}
            <div className="money-input">
              <span>Rp</span>
              <input
                inputMode="numeric"
                value={cash}
                onChange={(event) =>
                  setCash(event.target.value.replace(/\D/g, ""))
                }
                placeholder="0"
                autoFocus={mode === "close"}
              />
            </div>
          </label>
          {mode === "close" && hasCountedCash && (
            <div
              className={`cash-difference ${difference === 0 ? "balanced" : "unbalanced"}`}
            >
              <span>Selisih kas</span>
              <strong>{money(difference)}</strong>
            </div>
          )}
          {mode === "close" && hasCountedCash && difference !== 0 && (
            <label className="modal-label">
              Catatan selisih
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={3}
                placeholder="Jelaskan penyebab selisih"
              />
            </label>
          )}
          <button
            className="primary-action modal-primary"
            type="button"
            disabled={!canSubmit}
            onClick={() => setConfirming(true)}
          >
            {mode === "open" ? "Periksa pembukaan shift" : "Periksa penutupan shift"}{" "}
            <ArrowRight size={16} />
          </button>
        </>
      ) : (
        <>
          <div className="shift-confirmation">
            <strong>
              {mode === "open"
                ? "Pastikan data shift sudah benar."
                : "Pastikan kas fisik sudah dihitung dengan benar."}
            </strong>
            <dl>
              {mode === "open" ? (
                <div>
                  <dt>Petugas shift</dt>
                  <dd>{assignedEmployees.join(" & ")}</dd>
                </div>
              ) : (
                <>
                  <div>
                    <dt>Petugas shift</dt>
                    <dd>{assignedEmployees.join(" & ") || "Belum diisi"}</dd>
                  </div>
                  <div>
                    <dt>Kas seharusnya</dt>
                    <dd>{money(expectedCash)}</dd>
                  </div>
                  {difference !== 0 && (
                    <div>
                      <dt>Selisih kas</dt>
                      <dd>{money(difference)}</dd>
                    </div>
                  )}
                </>
              )}
              <div>
                <dt>{mode === "open" ? "Modal kas awal" : "Kas fisik"}</dt>
                <dd>{money(physicalCash)}</dd>
              </div>
              {mode === "close" && note.trim() && (
                <div>
                  <dt>Catatan</dt>
                  <dd>{note.trim()}</dd>
                </div>
              )}
            </dl>
            <p>
              {mode === "open"
                ? "Shift akan dibuka setelah dikonfirmasi."
                : "Shift akan ditutup dan rekap kas disimpan setelah dikonfirmasi."}
            </p>
          </div>
          <div className="shift-confirmation-actions">
            <button
              className="secondary-action"
              type="button"
              onClick={() => setConfirming(false)}
            >
              Kembali
            </button>
            <button
              className="primary-action"
              type="button"
              onClick={() =>
                onConfirm(physicalCash, note.trim(), assignedEmployees)
              }
            >
              {mode === "open" ? "Konfirmasi buka shift" : "Konfirmasi tutup shift"}
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}

function ReceiptModal({
  order,
  outletName,
  note,
  shiftEmployeeName,
  onClose,
  onPrint,
}) {
  return (
    <Modal
      title="Pembayaran berhasil"
      eyebrow={`Pesanan #${order.number}`}
      onClose={onClose}
      className="receipt-modal"
    >
      <div className="receipt-success">
        <span>
          <Check size={20} />
        </span>
        <div>
          <strong>Transaksi tersimpan</strong>
          <p>
            {new Date(order.createdAt).toLocaleString("id-ID", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>
      </div>
      <div className="receipt-preview">
        <div className="receipt-brand">
          <strong>{outletName}</strong>
          <span>
            {order.kind}
            {order.label ? ` · ${order.label}` : ""}
          </span>
        </div>
        {shiftEmployeeName && (
          <div className="receipt-line">
            <span>Petugas shift</span>
            <span>{shiftEmployeeName}</span>
          </div>
        )}
        {order.items.map((item) => {
          const original = (item.price + item.addOn) * item.quantity;
          const discount = Math.round((original * item.discount) / 100);
          return (
            <div className="receipt-item" key={item.key}>
              <span>
                {item.quantity} × {item.name}
                <small>{item.variant}</small>
                {item.note && <small>{item.note}</small>}
              </span>
              <span className="receipt-item-prices">
                {discount > 0 && <del>{money(original)}</del>}
                {discount > 0 && (
                  <small className="receipt-discount-amount">
                    Diskon {item.discount}% · −{money(discount)}
                  </small>
                )}
                <strong>{money(original - discount)}</strong>
              </span>
            </div>
          );
        })}
        <div className="receipt-rule" />
        <div className="receipt-line">
          <span>Subtotal</span>
          <span>{money(order.subtotal)}</span>
        </div>
        <div className="receipt-line">
          <span>PBJT</span>
          <span>{money(order.tax)}</span>
        </div>
        <div className="receipt-line receipt-grand">
          <strong>Total</strong>
          <strong>{money(order.total)}</strong>
        </div>
        <div className="receipt-line">
          <span>{order.paymentMethod}</span>
          <span>{money(order.received)}</span>
        </div>
        {order.paymentMethod === "Tunai" && (
          <div className="receipt-line">
            <span>Kembalian</span>
            <span>{money(order.change)}</span>
          </div>
        )}
        <p className="receipt-thanks">{note}</p>
      </div>
      <div className="receipt-actions">
        <button className="secondary-action" type="button" onClick={onClose}>
          Selesai
        </button>
        <button className="primary-action" type="button" onClick={onPrint}>
          <Printer size={16} />
          Cetak struk
        </button>
      </div>
    </Modal>
  );
}

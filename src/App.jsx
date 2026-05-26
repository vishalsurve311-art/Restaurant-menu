import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp, onSnapshot } from "firebase/firestore";

// ── Constants ──
import { COLORS } from "./constants/colors";
import { menuData, categoryOrder, categoryImages } from "./constants/menuData";

// ── Styles ──
import { injectStyles } from "./styles/globalStyles";

// ── Components ──
import OnboardingScreen from "./components/OnboardingScreen";
import ItemCard from "./components/ItemCard";
import CartDrawer from "./components/CartDrawer";
import ThankYouScreen from "./components/ThankYouScreen";



// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("home"); // home | category | search | thankyou
  const [activeCategory, setActiveCategory] = useState(null);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [customItems, setCustomItems] = useState([]);
  const [deletedItems, setDeletedItems] = useState(new Set());

  // ── Read initial table number from URL (?table=3) ──
  const initialTable = (() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("table");
    return t ? t.trim() : "";
  })();

  useEffect(() => { injectStyles(); }, []);

  useEffect(() => {
    const unsub1 = onSnapshot(collection(db, "customMenuItems"), (snap) => {
      setCustomItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    const unsub2 = onSnapshot(collection(db, "deletedMenuItems"), (snap) => {
      setDeletedItems(new Set(snap.docs.map(d => d.data().name)));
    });
    return () => { unsub1(); unsub2(); };
  }, []);

  // ── Hardware Back Button & Hash Routing ──
  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash;
      if (h === "#cart") {
        setCartOpen(true);
      } else if (h === "#thankyou") {
        setView("thankyou");
      } else if (h.startsWith("#cat-")) {
        setActiveCategory(h.replace("#cat-", ""));
        setView("category");
        setCartOpen(false);
      } else if (h === "" || h === "#home") {
        setView("home");
        // Don't reset search here automatically, let users search from home!
        setCartOpen(false);
      }
    };
    window.addEventListener("hashchange", handleHash);

    // Initial sync
    if (window.location.hash) handleHash();

    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // ── Cart helpers ──
  const cartCount = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  const cartTotal = Object.values(cart)
    .filter((i) => i.qty > 0)
    .reduce((s, i) => s + i.price * i.qty, 0);

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.name]: { ...item, qty: (prev[item.name]?.qty || 0) + 1 },
    }));
  };

  const incQty = (item) => addToCart(item);

  const decQty = (item) => {
    setCart((prev) => {
      const newQty = (prev[item.name]?.qty || 0) - 1;
      if (newQty <= 0) {
        const next = { ...prev };
        delete next[item.name];
        return next;
      }
      return { ...prev, [item.name]: { ...prev[item.name], qty: newQty } };
    });
  };

  const handleCheckout = async () => {
    const orderItems = Object.values(cart).filter((i) => i.qty > 0);

    try {
      await addDoc(collection(db, "orders"), {
        name: user.name,
        phone: user.phone,
        tableNumber: user.table,       // ← saved with every order
        paymentMethod: "unpaid",
        status: "new",
        items: orderItems.map((i) => ({
          name: i.name,
          qty: i.qty,
          price: i.price,
        })),
        total: cartTotal,
        createdAt: serverTimestamp(),
      });
      console.log("Order saved to Firestore ✅ (Table:", user.table, ")");
    } catch (err) {
      console.error("Failed to save order:", err);
    }

    setCart({});
    window.location.hash = "#thankyou";
  };

  // ── Search ──
  const getCategoryItems = (key) => {
    const base = menuData[key]?.items?.map(i => ({ ...i, category: key })) || [];
    const extra = customItems.filter(ci => ci.category === key);
    return [...base, ...extra].filter(i => !deletedItems.has(i.name));
  };

  const allItems = categoryOrder.flatMap(getCategoryItems);

  const searchResults =
    search.trim().length > 1
      ? allItems.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase())
      )
      : [];

  const seen = new Set();
  const uniqueSearchResults = searchResults.filter((i) => {
    if (seen.has(i.name)) return false;
    seen.add(i.name);
    return true;
  });

  // ── Shared item card renderer ──
  const renderItemCard = (item) => (
    <ItemCard
      key={item.name + (item.category || "")}
      item={item}
      qty={cart[item.name]?.qty || 0}
      onAdd={() => addToCart(item)}
      onInc={() => incQty(item)}
      onDec={() => decQty(item)}
    />
  );

  // ── Guards ──
  if (!user) return <OnboardingScreen onDone={setUser} initialTable={initialTable} />;
  if (view === "thankyou") return <ThankYouScreen userName={user.name} tableNumber={user.table} onOrderMore={() => { window.location.hash = "#home"; }} />;

  const catData = activeCategory ? menuData[activeCategory] : null;

  return (
    <div className="sns-root">

      {/* ── Header ── */}
      <div className="sns-header">
        <div className="sns-header-inner">
          <div>
            <div className="sns-logo">SWAAD N SIP</div>
            <span className="sns-logo-sub">Street food • Shakes • Vibes</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Table badge */}
            <div style={{
              background: "rgba(210,4,45,0.15)",
              border: "1px solid rgba(210,4,45,0.35)",
              borderRadius: 10,
              padding: "4px 12px",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#D2042D",
              letterSpacing: "0.3px",
            }}>
              🪑 {user.table === "Walk-in" ? "Walk-in" : `Table ${user.table}`}
            </div>
            <button className="sns-cart-btn" onClick={() => window.location.hash = "#cart"}>
              🛒
              {cartCount > 0 && <span className="sns-cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      {/* ── Search Bar ── */}
      <div className="sns-search-wrap">
        <div className="sns-search-container">
          <span className="sns-search-icon">🔍</span>
          <input
            className="sns-search"
            placeholder="Search food, drinks..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setView(e.target.value ? "search" : "home");
            }}
          />
        </div>
      </div>

      {/* ── Search Results ── */}
      {view === "search" && search.trim().length > 1 && (
        <div className="sns-menu-page">
          {uniqueSearchResults.length === 0 ? (
            <div style={{ textAlign: "center", color: COLORS.muted, padding: "40px 0" }}>
              No items found for "{search}" 😔
            </div>
          ) : (
            <>
              <div className="sns-search-banner">
                {uniqueSearchResults.length} result{uniqueSearchResults.length !== 1 ? "s" : ""} for "{search}"
              </div>
              <div className="sns-items">{uniqueSearchResults.map(renderItemCard)}</div>
            </>
          )}
        </div>
      )}

      {/* ── Home — Category Grid ── */}
      {view === "home" && (
        <>
          <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 16px 8px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 900, color: COLORS.text }}>
              Hey {user.name}! 👋
            </div>
            <div style={{ color: COLORS.muted, fontSize: "0.82rem", marginTop: 2 }}>
              What are you craving today?
            </div>
          </div>

          <div style={{ height: "calc(100vh - 190px)", overflowY: "auto", msOverflowStyle: "none", scrollbarWidth: "none" }}>
            <div className="sns-categories" style={{ paddingBottom: 120 }}>
              {categoryOrder.map((key) => {
                const cat = menuData[key];
                return (
                  <div
                    key={key}
                    className="sns-cat-card"
                    style={{ border: "1.5px solid rgba(210,4,45,0.09)" }}
                    onClick={() => {
                      window.location.hash = `#cat-${key}`;
                      setSearch("");
                    }}
                  >
                    <img
                      className="sns-cat-img"
                      src={categoryImages[key]}
                      alt={cat.label}
                      loading="lazy"
                    />
                    <div
                      className="sns-cat-overlay"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)" }}
                    >
                      <span className="sns-cat-emoji">{cat.emoji}</span>
                      <div className="sns-cat-name">{cat.label}</div>
                      <div className="sns-cat-count">{cat.items.length} items</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ── Category Menu ── */}
      {view === "category" && catData && (
        <div className="sns-menu-page" style={{ paddingTop: 0 }}>
          <button className="sns-back-btn" onClick={() => window.history.back()}>
            ← Back to Menu
          </button>

          <div className="sns-cat-banner">
            <img src={categoryImages[activeCategory]} alt={catData.label} />
            <div className="sns-cat-banner-text">
              <span className="emoji">{catData.emoji}</span>
              <h2>{catData.label}</h2>
            </div>
          </div>

          <div className="sns-items" style={{ height: "calc(100vh - 350px)", overflowY: "auto", paddingBottom: 80, msOverflowStyle: "none", scrollbarWidth: "none" }}>
            {getCategoryItems(activeCategory).map((item) => renderItemCard(item))}
          </div>
        </div>
      )
      }

      {/* ── Cart Drawer ── */}
      {
        cartOpen && (
          <CartDrawer
            cart={cart}
            onClose={() => window.history.back()}
            onCheckout={handleCheckout}
          />
        )
      }

      {/* ── Floating Cart Bar ── */}
      {
        cartCount > 0 && !cartOpen && (
          <div
            onClick={() => window.location.hash = "#cart"}
            style={{
              position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
              width: "calc(100% - 32px)", maxWidth: 440,
              background: "linear-gradient(135deg, #D2042D, #b00325)",
              borderRadius: 16, padding: "14px 20px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              cursor: "pointer", zIndex: 150,
              boxShadow: "0 8px 32px rgba(210,4,45,0.5)",
            }}
          >
            <span style={{ color: "#3a050c", fontWeight: 800, fontSize: "0.9rem" }}>
              🛒 {cartCount} item{cartCount > 1 ? "s" : ""}
            </span>
            <span style={{ color: "#D2042D", fontWeight: 900, fontSize: "0.95rem" }}>
              ₹{cartTotal} · View Cart →
            </span>
          </div>
        )
      }

    </div >
  );
}

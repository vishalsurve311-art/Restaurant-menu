import { useState, useEffect, useRef } from "react";
import { db } from "../firebase";
import {
  collection, onSnapshot, doc,
  updateDoc, serverTimestamp, query, orderBy, addDoc
} from "firebase/firestore";

import { categoryOrder, menuData } from "../constants/menuData";

import { injectAdminStyles } from "./styles/adminStyles";
import NewOrderPopup from "./components/NewOrderPopup";
import NewOrdersPage from "./components/NewOrdersPage";
import KitchenPage from "./components/KitchenPage";
import RevenuePage from "./components/RevenuePage";

const ESP32_CONFIG = {
  "1": "table1.local",
  "2": "table2.local",
};
// ── AdminApp ──────────────────────────────────────────────────────────────────
export default function AdminApp() {
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("new");       // new | kitchen | revenue
  const [popup, setPopup] = useState(null);        // order to show in popup
  const [clock, setClock] = useState("");
  const knownIds = useRef(new Set());

  // Custom Menu Sync
  const [customItems, setCustomItems] = useState([]);
  const [deletedItems, setDeletedItems] = useState(new Set());

  const [menuOpen, setMenuOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => { injectAdminStyles(); }, []);

  // ── Clock ──
  useEffect(() => {
    const t = setInterval(() => {
      setClock(new Date().toLocaleTimeString("en-IN"));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // ── Sync Custom / Deleted Menu ──
  useEffect(() => {
    const unsub1 = onSnapshot(collection(db, "customMenuItems"), (snap) => {
      setCustomItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    const unsub2 = onSnapshot(collection(db, "deletedMenuItems"), (snap) => {
      setDeletedItems(new Set(snap.docs.map(d => d.data().name)));
    });
    return () => { unsub1(); unsub2(); };
  }, []);

  // ── Beep ──
  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 160, 320].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880;
        const t = ctx.currentTime + delay / 1000;
        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.start(t); osc.stop(t + 0.28);
      });
    } catch (_) { }
  };

  // ── Real-time Firestore listener ──
  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const all = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setOrders(all);

      // Check for genuinely new orders
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
          const order = { id: change.doc.id, ...change.doc.data() };
          if (!knownIds.current.has(order.id)) {
            knownIds.current.add(order.id);
            if ((order.status || "new") === "new") {
              setPopup(order);
              playBeep();
            }
          }
        }
      });
    });

    return () => unsub();
  }, []);

  // ── Actions ──
  const acceptOrder = async (id) => {
    await updateDoc(doc(db, "orders", id), {
      status: "accepted",
      acceptedAt: serverTimestamp(),
    });
    setPopup(null);
  };

  const declineOrder = async (id) => {
    await updateDoc(doc(db, "orders", id), {
      status: "declined",
      declinedAt: serverTimestamp(),
    });
    setPopup(null);
  };

  const notifyESP = async (id, tableNumber) => {
    const targetIP = ESP32_CONFIG[String(tableNumber)];

    if (!targetIP) {
      alert(`No kitchen buzzer explicitly configured for Table ${tableNumber || "this order"}.`);
      return;
    }

    try {
      const res = await fetch(`http://${targetIP}/notify`);
      if (res.ok) console.log(`✅ ESP32 for Table ${tableNumber} notified!`);
    } catch (err) {
      console.warn(`⚠️ ESP32 offline for Table ${tableNumber}:`, err.message);
      alert(`Could not connect to ESP32 for Table ${tableNumber}. Check if it is ON.`);
    }
  };

  const markDone = async (id) => {
    await updateDoc(doc(db, "orders", id), {
      status: "done",
      doneAt: serverTimestamp(),
    });
  };

  const handlePayment = async (id, method) => {
    try {
      await updateDoc(doc(db, "orders", id), {
        paymentMethod: method,
      });
    } catch (err) {
      console.error("Failed to update payment:", err);
    }
  };

  // ── Counts for nav badges ──
  const newCount = orders.filter((o) => (o.status || "new") === "new").length;
  const kitchenCount = orders.filter((o) => o.status === "accepted").length;

  return (
    <>
      {/* ── Header ── */}
      <div className="adm-header">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ position: "relative" }}>
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "transparent", border: "none", color: "#3a050c", fontSize: "1.5rem", cursor: "pointer", padding: "0 8px" }}
            >⋮</button>
            {menuOpen && (
              <div style={{
                position: "absolute", top: "100%", left: 0, background: "#FFF299", color: "#3a050c",
                borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", zIndex: 100,
                minWidth: 160, overflow: "hidden"
              }}>
                <div 
                  style={{ padding: "12px 16px", cursor: "pointer", borderBottom: "1px solid #eee", fontSize: "0.9rem", fontWeight: 600 }}
                  onClick={() => { setAddModalOpen(true); setMenuOpen(false); }}
                >
                  ➕ Add new menu item
                </div>
                <div 
                  style={{ padding: "12px 16px", cursor: "pointer", fontSize: "0.9rem", fontWeight: 600, color: "red" }}
                  onClick={() => { setDeleteModalOpen(true); setMenuOpen(false); }}
                >
                  🗑️ Delete menu item
                </div>
              </div>
            )}
          </div>
          <div>
            <div className="adm-logo">SWAAD N SIP</div>
            <span className="adm-logo-tag">Admin Panel</span>
          </div>
        </div>
        <div className="adm-header-right">
          <div className="adm-live">Live</div>
          <div className="adm-clock">{clock}</div>
        </div>
      </div>

      {/* ── Nav Tabs ── */}
      <div className="adm-nav">
        <button
          className={`adm-nav-btn ${tab === "new" ? "active" : ""}`}
          onClick={() => setTab("new")}
        >
          🆕 New Orders
          {newCount > 0 && <span className="adm-nav-count">{newCount}</span>}
        </button>

        <button
          className={`adm-nav-btn ${tab === "kitchen" ? "active" : ""}`}
          onClick={() => setTab("kitchen")}
        >
          👨‍🍳 In Kitchen
          {kitchenCount > 0 && <span className="adm-nav-count green">{kitchenCount}</span>}
        </button>

        <button
          className={`adm-nav-btn ${tab === "revenue" ? "active" : ""}`}
          onClick={() => setTab("revenue")}
        >
          💰 Revenue
        </button>
      </div>

      {/* ── Pages ── */}
      {tab === "new" && <NewOrdersPage orders={orders} onAccept={acceptOrder} onDecline={declineOrder} />}
      {tab === "kitchen" && <KitchenPage orders={orders} onNotify={notifyESP} onDone={markDone} onPayment={handlePayment} />}
      {tab === "revenue" && <RevenuePage orders={orders} />}

      {/* ── New Order Popup ── */}
      {popup && (
        <NewOrderPopup
          order={popup}
          onAccept={acceptOrder}
          onDecline={declineOrder}
          onClose={() => setPopup(null)}
        />
      )}

      {/* ── Add Menu Item Modal ── */}
      {addModalOpen && (
        <AddMenuItemModal onClose={() => setAddModalOpen(false)} />
      )}

      {/* ── Delete Menu Item Modal ── */}
      {deleteModalOpen && (
        <DeleteMenuItemModal 
          onClose={() => setDeleteModalOpen(false)}
          customItems={customItems}
          deletedItems={deletedItems}
        />
      )}
    </>
  );
}

// ── Modals ──

function AddMenuItemModal({ onClose }) {
  const [form, setForm] = useState({ name: "", desc: "", price: "", photo: "", category: categoryOrder[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) return alert("Fill required fields");
    try {
      await addDoc(collection(db, "customMenuItems"), {
        ...form,
        price: Number(form.price),
      });
      alert("Added successfully!");
      onClose();
    } catch (err) {
      alert("Error adding item");
    }
  };

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
      <div style={{ background: "#FFF299", padding: 24, borderRadius: 16, width: "90%", maxWidth: 400, color: "#3a050c" }}>
        <h3>Add New Menu Item</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} style={{ padding: 8, borderRadius: 6 }}>
            {categoryOrder.map(c => <option key={c} value={c}>{menuData[c]?.label || c}</option>)}
          </select>
          <input placeholder="Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ padding: 8, borderRadius: 6 }} required />
          <input placeholder="Description" value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} style={{ padding: 8, borderRadius: 6 }} />
          <input placeholder="Photo URL" value={form.photo} onChange={e => setForm({...form, photo: e.target.value})} style={{ padding: 8, borderRadius: 6 }} />
          <input type="number" placeholder="Price *" value={form.price} onChange={e => setForm({...form, price: e.target.value})} style={{ padding: 8, borderRadius: 6 }} required />
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button type="submit" style={{ flex: 1, padding: 12, background: "green", color: "#3a050c", borderRadius: 8, border: "none", fontWeight: "bold", cursor: "pointer" }}>Add</button>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: 12, background: "#FFEB85", color: "#3a050c", borderRadius: 8, border: "none", cursor: "pointer" }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteMenuItemModal({ onClose, customItems, deletedItems }) {
  const [category, setCategory] = useState(categoryOrder[0]);

  // Compute active items for selected category
  const baseItems = menuData[category]?.items?.map(i => ({...i, category})) || [];
  const extraItems = customItems.filter(i => i.category === category);
  const activeItems = [...baseItems, ...extraItems].filter(i => !deletedItems.has(i.name));

  const [selectedItem, setSelectedItem] = useState("");

  const handleDelete = async () => {
    if (!selectedItem) return alert("Select an item to delete");
    try {
      await addDoc(collection(db, "deletedMenuItems"), { name: selectedItem });
      alert("Deleted successfully!");
      setSelectedItem("");
    } catch (err) {
      alert("Error deleting item");
    }
  };

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
      <div style={{ background: "#FFF299", padding: 24, borderRadius: 16, width: "90%", maxWidth: 400, color: "#3a050c" }}>
        <h3>Delete Menu Item</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
          <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
            {categoryOrder.map(c => <option key={c} value={c}>{menuData[c]?.label || c}</option>)}
          </select>
          <select value={selectedItem} onChange={e => setSelectedItem(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
            <option value="">-- Select Item --</option>
            {activeItems.map(item => (
              <option key={item.name} value={item.name}>{item.name}</option>
            ))}
          </select>
          
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button onClick={handleDelete} style={{ flex: 1, padding: 12, background: "red", color: "#3a050c", borderRadius: 8, border: "none", fontWeight: "bold", cursor: "pointer" }}>Delete</button>
            <button onClick={onClose} style={{ flex: 1, padding: 12, background: "#FFEB85", color: "#3a050c", borderRadius: 8, border: "none", cursor: "pointer" }}>Done</button>
          </div>
        </div>
      </div>
    </div>
  );
}

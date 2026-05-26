// ── NewOrderPopup ─────────────────────────────────────────────────────────────
export default function NewOrderPopup({ order, onAccept, onDecline, onClose }) {
  if (!order) return null;

  const isPaid = order.paymentMethod === "online";
  const table = order.tableNumber || "Walk-in";

  return (
    <div className="adm-popup-overlay">
      <div className="adm-popup" style={{ position: "relative" }}>
        {/* Close Button */}
        <div
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            cursor: "pointer",
            fontSize: "1.2rem",
            color: "var(--muted)",
            width: "30px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "rgba(210,4,45,0.05)",
            transition: "background 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(210,4,45,0.1)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "rgba(210,4,45,0.05)"}
        >
          ✕
        </div>
        <div className="adm-popup-bell">🔔</div>
        <div className="adm-popup-title">New Order!</div>
        <div className="adm-popup-sub">A customer just placed an order</div>

        {/* Table number highlight */}
        <div style={{
          background: "rgba(210,4,45,0.12)",
          border: "1px solid rgba(210,4,45,0.35)",
          borderRadius: 12,
          padding: "8px 20px",
          marginBottom: 16,
          display: "inline-block",
          fontSize: "1rem",
          fontWeight: 800,
          color: "#D2042D",
          letterSpacing: "0.5px",
        }}>
          🪑 {table === "Walk-in" ? "Walk-in Customer" : `Table ${table}`}
        </div>

        <div className="adm-popup-info">
          <div className="adm-popup-customer">
            👤 {order.name} &nbsp;·&nbsp; 📞 {order.phone}
          </div>
          <div className="adm-popup-items" style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            marginTop: "12px",
            marginBottom: "16px",
            maxHeight: "220px",
            overflowY: "auto",
            paddingRight: "6px"
          }}>
            {order.items.map((i, idx) => (
              <div key={idx} style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: idx < order.items.length - 1 ? "1px dashed rgba(210,4,45,0.15)" : "none",
                paddingBottom: idx < order.items.length - 1 ? "6px" : "0"
              }}>
                <span>{i.name} <span style={{ opacity: 0.8 }}>× {i.qty}</span></span>
                <span style={{ color: "var(--accent)", fontWeight: 700 }}>₹{i.price * i.qty}</span>
              </div>
            ))}
          </div>
          <div className="adm-popup-total">
            ₹{order.total} &nbsp;
            <span style={{
              fontSize: "0.78rem", fontWeight: 600,
              color: isPaid ? "#38bdf8" : "#22c55e"
            }}>
              {isPaid ? "📱 UPI — PAID" : "💵 Cash on delivery"}
            </span>
          </div>
        </div>

        <div className="adm-popup-btns">
          <button className="adm-popup-accept" onClick={() => onAccept(order.id)}>
            ✅ Accept Order
          </button>
          <button className="adm-popup-decline" onClick={() => onDecline(order.id)}>
            ✕ Decline
          </button>
        </div>
      </div>
    </div>
  );
}

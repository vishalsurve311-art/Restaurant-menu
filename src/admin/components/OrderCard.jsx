// ── OrderCard ─────────────────────────────────────────────────────────────────
export default function OrderCard({ order, onAccept, onDecline, onNotify, onDone, onPayment }) {
  const status = order.status || "new";
  const table = order.tableNumber || "Walk-in";

  const fmtTime = (ts) => {
    if (!ts) return "just now";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className={`adm-card status-${status}`}>
      {/* Top row */}
      <div className="adm-card-top">
        <div>
          <div className="adm-card-name">👤 {order.name}</div>
          <div className="adm-card-phone">📞 {order.phone}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <div className="adm-card-id">#{order.id.slice(-5).toUpperCase()}</div>
          {/* Table badge */}
          <div style={{
            background: "rgba(210,4,45,0.12)",
            border: "1px solid rgba(210,4,45,0.3)",
            borderRadius: 8,
            padding: "3px 10px",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "#D2042D",
            letterSpacing: "0.3px",
          }}>
            🪑 {table === "Walk-in" ? "Walk-in" : `Table ${table}`}
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="adm-card-items">
        {order.items.map((item, idx) => (
          <div className="adm-card-item-row" key={idx}>
            <span>{item.name} × {item.qty}</span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="adm-card-footer">
        <div className="adm-card-total">₹{order.total}</div>
        <div className="adm-card-meta">
          {order.paymentMethod === "online" && <span className="adm-pay-badge adm-pay-upi">✅ UPI</span>}
          {order.paymentMethod === "cash" && <span className="adm-pay-badge adm-pay-cash">✅ Cash</span>}
          {order.paymentMethod === "unpaid" && <span className="adm-pay-badge" style={{background: "rgba(210,4,45,0.1)", color: "#aaa"}}>Pending</span>}
          <span className="adm-card-time">{fmtTime(order.createdAt)}</span>
        </div>
      </div>

      {/* Action buttons — only for new orders */}
      {status === "new" && (
        <div className="adm-card-btns">
          <button className="adm-btn adm-btn-accept" onClick={() => onAccept(order.id)}>
            ✅ Accept
          </button>
          <button className="adm-btn adm-btn-decline" onClick={() => onDecline(order.id)}>
            ✕ Decline
          </button>
        </div>
      )}

      {/* Action buttons — only for accepted orders */}
      {status === "accepted" && (
        <>
          <div className="adm-card-btns" style={{ marginBottom: "10px" }}>
             <button className="adm-btn" onClick={() => onPayment && onPayment(order.id, 'cash')} style={{ background: "rgba(34,197,94,0.15)", color: "var(--green)" }}>💵 Cash</button>
             <button className="adm-btn" onClick={() => onPayment && onPayment(order.id, 'online')} style={{ background: "rgba(56,189,248,0.15)", color: "var(--blue)" }}>📱 UPI</button>
          </div>
          <div className="adm-card-btns" style={{ marginBottom: "10px" }}>
            <button className="adm-btn adm-btn-esp" onClick={onNotify} style={{ background: "rgba(56,189,248,0.15)", color: "#38bdf8", border: "1px solid rgba(56,189,248,0.3)", fontWeight: 800 }}>
              🔔 READY
            </button>
            <button className="adm-btn adm-btn-ready" onClick={onDone} style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
              ✅ DONE
            </button>
          </div>
          <div className="adm-esp-note" style={{ color: "#38bdf8", background: "rgba(56,189,248,0.08)", border: "1px dashed rgba(56,189,248,0.25)" }}>
            📡 Clicking READY will notify ESP32 device
          </div>
        </>
      )}

      {/* Done state */}
      {status === "done" && (
        <div style={{
          textAlign: "center", padding: "10px 0",
          color: "#22c55e", fontWeight: 700, fontSize: "0.85rem"
        }}>
          ✔ Done!
        </div>
      )}
    </div>
  );
}

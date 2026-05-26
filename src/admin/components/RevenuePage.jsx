// ── RevenuePage ───────────────────────────────────────────────────────────────
export default function RevenuePage({ orders }) {
  // Filter only today's orders
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayOrders = orders.filter((o) => {
    if (!o.createdAt) return true;
    const d = o.createdAt.toDate ? o.createdAt.toDate() : new Date(o.createdAt);
    return d >= today;
  });

  const declined = todayOrders.filter((o) => o.status === "declined");
  const accepted = todayOrders.filter((o) => o.status !== "declined");
  const totalRev = accepted.reduce((s, o) => s + (o.total || 0), 0);
  const upiRev = accepted.filter((o) => o.paymentMethod === "online").reduce((s, o) => s + (o.total || 0), 0);
  const cashRev = accepted.filter((o) => o.paymentMethod === "cash").reduce((s, o) => s + (o.total || 0), 0);

  const fmtTime = (ts) => {
    if (!ts) return "—";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  const statusPill = (status) => {
    const map = {
      new: ["pill-new", "New"],
      accepted: ["pill-accepted", "Accepted"],
      ready: ["pill-ready", "Ready"],
      done: ["pill-ready", "Done"],
      declined: ["pill-declined", "Declined"],
    };
    const [cls, label] = map[status] || ["pill-new", status];
    return <span className={`adm-status-pill ${cls}`}>{label}</span>;
  };

  return (
    <div className="adm-page">

      {/* ── Stat cards ── */}
      <div className="adm-revenue-grid">
        <div className="adm-rev-stat">
          <div className="adm-rev-icon yellow">📦</div>
          <div>
            <div className="adm-rev-num">{todayOrders.length}</div>
            <div className="adm-rev-label">Total Orders Today</div>
          </div>
        </div>
        <div className="adm-rev-stat">
          <div className="adm-rev-icon green">💰</div>
          <div>
            <div className="adm-rev-num">₹{totalRev}</div>
            <div className="adm-rev-label">Total Revenue</div>
          </div>
        </div>
        <div className="adm-rev-stat">
          <div className="adm-rev-icon blue">📱</div>
          <div>
            <div className="adm-rev-num">₹{upiRev}</div>
            <div className="adm-rev-label">UPI Revenue</div>
          </div>
        </div>
        <div className="adm-rev-stat">
          <div className="adm-rev-icon green" style={{ background: "rgba(34,197,94,0.12)" }}>💵</div>
          <div>
            <div className="adm-rev-num">₹{cashRev}</div>
            <div className="adm-rev-label">Cash Revenue</div>
          </div>
        </div>
        <div className="adm-rev-stat">
          <div className="adm-rev-icon red">✕</div>
          <div>
            <div className="adm-rev-num">{declined.length}</div>
            <div className="adm-rev-label">Declined Orders</div>
          </div>
        </div>
        <div className="adm-rev-stat">
          <div className="adm-rev-icon yellow">⭐</div>
          <div>
            <div className="adm-rev-num">
              {accepted.length > 0 ? `₹${Math.round(totalRev / accepted.length)}` : "₹0"}
            </div>
            <div className="adm-rev-label">Avg Order Value</div>
          </div>
        </div>
      </div>

      {/* ── Order history table ── */}
      <div className="adm-table-wrap">
        <div className="adm-table-head">📋 Today's Order Log</div>
        {todayOrders.length === 0 ? (
          <div className="adm-empty" style={{ gridColumn: "unset" }}>
            <div className="adm-empty-icon">📭</div>
            <div className="adm-empty-text">No orders yet today</div>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Table</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {[...todayOrders].reverse().map((o) => {
                const table = o.tableNumber || "Walk-in";
                return (
                  <tr key={o.id}>
                    <td style={{ fontFamily: "monospace", color: "var(--muted)" }}>
                      #{o.id.slice(-5).toUpperCase()}
                    </td>
                    <td>
                      <span style={{
                        background: "rgba(210,4,45,0.12)",
                        border: "1px solid rgba(210,4,45,0.25)",
                        borderRadius: 6,
                        padding: "2px 8px",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#D2042D",
                      }}>
                        🪑 {table === "Walk-in" ? "Walk-in" : `T-${table}`}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{o.name}</td>
                    <td style={{ color: "var(--muted)" }}>{o.phone}</td>
                    <td style={{ color: "rgba(241,245,249,0.7)", fontSize: "0.78rem" }}>
                      {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
                    </td>
                    <td style={{ color: "var(--accent)", fontWeight: 700 }}>₹{o.total}</td>
                    <td>
                      {o.paymentMethod === "online" && <span className="adm-pay-badge adm-pay-upi">📱 UPI</span>}
                      {o.paymentMethod === "cash" && <span className="adm-pay-badge adm-pay-cash">💵 Cash</span>}
                      {o.paymentMethod === "unpaid" && <span className="adm-pay-badge" style={{background: "rgba(210,4,45,0.1)", color: "#aaa"}}>Pending</span>}
                    </td>
                    <td>{statusPill(o.status || "new")}</td>
                    <td style={{ color: "var(--muted)" }}>{fmtTime(o.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

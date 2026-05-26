import OrderCard from "./OrderCard";

// ── NewOrdersPage ─────────────────────────────────────────────────────────────
export default function NewOrdersPage({ orders, onAccept, onDecline }) {
  const newOrders = orders.filter((o) => (o.status || "new") === "new");

  return (
    <div className="adm-page">
      <div className="adm-orders-grid">
        {newOrders.length === 0 ? (
          <div className="adm-empty">
            <div className="adm-empty-icon">🕐</div>
            <div className="adm-empty-text">No new orders right now.<br />They'll appear here instantly!</div>
          </div>
        ) : (
          newOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAccept={onAccept}
              onDecline={onDecline}
              onReady={() => {}}
            />
          ))
        )}
      </div>
    </div>
  );
}

import OrderCard from "./OrderCard";

// ── KitchenPage ───────────────────────────────────────────────────────────────
export default function KitchenPage({ orders, onNotify, onDone, onPayment }) {
  const kitchenOrders = orders.filter((o) => o.status === "accepted");

  return (
    <div className="adm-page">
      <div className="adm-orders-grid">
        {kitchenOrders.length === 0 ? (
          <div className="adm-empty">
            <div className="adm-empty-icon">🍳</div>
            <div className="adm-empty-text">No orders in kitchen.<br />Accept new orders to see them here!</div>
          </div>
        ) : (
          kitchenOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAccept={() => { }}
              onDecline={() => { }}
              onNotify={() => onNotify(order.id, order.tableNumber)}
              onDone={() => onDone(order.id)}
              onPayment={onPayment}
            />
          ))
        )}
      </div>
    </div>
  );
}

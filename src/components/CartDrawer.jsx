// ── CartDrawer ────────────────────────────────────────────────────────────────
export default function CartDrawer({ cart, onClose, onCheckout }) {
  const items = Object.values(cart).filter((i) => i.qty > 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <div className="sns-cart-overlay" onClick={onClose} />
      <div className="sns-cart-drawer">
        <div className="sns-cart-handle" />
        <div className="sns-cart-title">🛒 Your Order</div>

        {items.length === 0 ? (
          <div className="sns-empty-cart">
            Your cart is empty 🥺<br />Add something yummy!
          </div>
        ) : (
          <>
            {items.map((item) => (
              <div className="sns-cart-item" key={item.name}>
                <span className="sns-cart-item-name">
                  {item.name} × {item.qty}
                </span>
                <span className="sns-cart-item-price">₹{item.price * item.qty}</span>
              </div>
            ))}

            <div className="sns-cart-total">
              <span>Total</span>
              <span style={{ color: "#D2042D" }}>₹{total}</span>
            </div>

            <button
              className="sns-checkout-btn"
              onClick={onCheckout}
            >
              Place Order · ₹{total} →
            </button>
          </>
        )}
      </div>
    </>
  );
}

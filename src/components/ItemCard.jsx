import { isBestseller } from "../utils/helpers";

// ── ItemCard ──────────────────────────────────────────────────────────────────
export default function ItemCard({ item, qty, onAdd, onInc, onDec }) {
  return (
    <div className="sns-item-card">
      {item.photo && (
        <img
          src={item.photo}
          alt={item.name}
          style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, marginRight: 12, flexShrink: 0 }}
        />
      )}
      <div className="sns-item-info">
        <div className="sns-item-name">
          {item.name}
          {isBestseller(item.name) && (
            <span className="sns-best-badge">BESTSELLER</span>
          )}
        </div>
        <div className="sns-item-desc">{item.desc}</div>
        <div className="sns-item-price">₹{item.price}</div>
      </div>

      {qty === 0 ? (
        <button className="sns-item-add" onClick={onAdd}>
          + Add
        </button>
      ) : (
        <div className="sns-item-qty">
          <button className="sns-qty-btn" onClick={onDec}>−</button>
          <span className="sns-qty-num">{qty}</span>
          <button className="sns-qty-btn" onClick={onInc}>+</button>
        </div>
      )}
    </div>
  );
}

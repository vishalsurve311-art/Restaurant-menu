import { COLORS } from "../constants/colors";

// ── ThankYouScreen ────────────────────────────────────────────────────────────
export default function ThankYouScreen({ userName, onOrderMore }) {
  return (
    <div className="sns-thankyou">
      <div className="sns-ty-emoji">
        🎉
      </div>

      <div className="sns-ty-title">Order Placed!</div>
      <div className="sns-ty-name">Thank you, {userName}! 🙌</div>

      <div style={{ color: COLORS.muted, fontSize: "0.9rem" }}>
        Pay at the counter or via UPI when you collect.
      </div>

      <div className="sns-ty-note">
        <span>📟 Look at the device on the table</span>
        <br />
        for your live order status. We're preparing your food with love! 🍴
      </div>

      <div style={{ marginTop: 32 }}>
        <button
          onClick={onOrderMore}
          style={{
            background: "linear-gradient(135deg, #D2042D, #f59e0b)",
            color: "#FFF299",
            border: "none",
            borderRadius: 14,
            padding: "14px 24px",
            fontSize: "1rem",
            fontWeight: 800,
            cursor: "pointer",
            width: "100%",
            maxWidth: 220,
            boxShadow: "0 6px 20px rgba(210,4,45,0.3)"
          }}
        >
          ➕ Order More
        </button>
      </div>
    </div>
  );
}

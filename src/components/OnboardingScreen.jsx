import { useState } from "react";

// ── OnboardingScreen ──────────────────────────────────────────────────────────
export default function OnboardingScreen({ onDone, initialTable }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [table, setTable] = useState(initialTable || "");
  const [err, setErr] = useState("");

  const handleStart = () => {
    if (!name.trim()) return setErr("Please enter your name 👋");
    if (!/^\d{10}$/.test(phone.trim())) return setErr("Enter a valid 10-digit phone number");
    if (!table.trim()) return setErr("Please enter your table number");
    onDone({ name: name.trim(), phone: phone.trim(), table: table.trim() });
  };

  return (
    <div className="sns-onboard">
      <div className="sns-onboard-logo">SWAAD N SIP</div>
      <div className="sns-onboard-tag">Street food • Shakes • Vibes</div>

      <div className="sns-onboard-card">
        <h3>Welcome! 👋</h3>
        <p>Tell us who you are before we serve you the good stuff.</p>

        <label className="sns-input-label">Your Name...</label>
        <input
          className="sns-input"
          placeholder="Your Name..."
          value={name}
          onChange={(e) => { setName(e.target.value); setErr(""); }}
        />

        <label className="sns-input-label">Phone Number</label>
        <input
          className="sns-input"
          placeholder="10-digit mobile no."
          type="tel"
          maxLength={10}
          value={phone}
          onChange={(e) => { setPhone(e.target.value); setErr(""); }}
        />

        <label className="sns-input-label">Table Number</label>
        <input
          className="sns-input"
          placeholder="e.g. 3, Walk-in..."
          value={table}
          disabled={Boolean(initialTable)}
          style={{ opacity: initialTable ? 0.6 : 1, cursor: initialTable ? 'not-allowed' : 'text' }}
          onChange={(e) => { setTable(e.target.value); setErr(""); }}
        />

        {err && (
          <div style={{ color: "#ff4d6d", fontSize: "0.82rem", fontWeight: 700, marginBottom: 12 }}>
            {err}
          </div>
        )}

        <button className="sns-start-btn" onClick={handleStart}>
          Let's Eat! 🍴
        </button>
      </div>
    </div>
  );
}

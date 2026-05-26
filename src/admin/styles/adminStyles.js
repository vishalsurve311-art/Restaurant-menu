export const injectAdminStyles = () => {
  if (document.getElementById("sns-admin-styles")) return;
  const style = document.createElement("style");
  style.id = "sns-admin-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #0b0f1a;
      --surface:  #111827;
      --surface2: #1a2235;
      --border:   rgba(210,4,45,0.08);
      --accent:   #D2042D;
      --green:    #22c55e;
      --blue:     #38bdf8;
      --red:      #ff4d6d;
      --orange:   #fb923c;
      --purple:   #b00325;
      --text:     #f1f5f9;
      --muted:    #64748b;
    }

    body { background: var(--bg); font-family: 'DM Sans', sans-serif; color: var(--text); }

    /* ── Header ── */
    .adm-header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 0 32px;
      display: flex; align-items: center; justify-content: space-between;
      height: 64px; position: sticky; top: 0; z-index: 100;
      box-shadow: 0 1px 24px rgba(0,0,0,0.4);
    }
    .adm-logo {
      font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 900;
      background: linear-gradient(90deg, #D2042D, #ff4d6d);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .adm-logo-tag {
      font-size: 0.62rem; font-weight: 600; color: var(--muted);
      letter-spacing: 2px; text-transform: uppercase; display: block; margin-top: 1px;
      -webkit-text-fill-color: var(--muted);
    }
    .adm-header-right { display: flex; align-items: center; gap: 16px; }
    .adm-live {
      display: flex; align-items: center; gap: 7px;
      font-size: 0.78rem; font-weight: 600; color: var(--green);
    }
    .adm-live::before {
      content: ''; width: 8px; height: 8px;
      background: var(--green); border-radius: 50%; animation: adm-pulse 1.5s infinite;
    }
    @keyframes adm-pulse {
      0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.4)}
    }
    .adm-clock { font-size: 0.82rem; color: var(--muted); font-weight: 500; }

    /* ── Nav Tabs ── */
    .adm-nav {
      display: flex; gap: 4px;
      background: var(--surface); border-bottom: 1px solid var(--border);
      padding: 0 32px;
    }
    .adm-nav-btn {
      padding: 14px 20px; font-size: 0.85rem; font-weight: 600;
      font-family: 'DM Sans', sans-serif;
      background: transparent; border: none; color: var(--muted);
      cursor: pointer; border-bottom: 2px solid transparent;
      transition: color 0.15s, border-color 0.15s;
      display: flex; align-items: center; gap: 8px;
    }
    .adm-nav-btn:hover { color: var(--text); }
    .adm-nav-btn.active { color: var(--accent); border-bottom-color: var(--accent); }
    .adm-nav-count {
      background: var(--accent); color: #FFF299;
      border-radius: 20px; font-size: 0.68rem; font-weight: 800;
      padding: 1px 7px; min-width: 20px; text-align: center;
    }
    .adm-nav-count.green { background: var(--green); color: #3a050c; }
    .adm-nav-count.blue  { background: var(--blue);  color: #3a050c; }

    /* ── Page wrapper ── */
    .adm-page { max-width: 1300px; margin: 0 auto; padding: 28px 32px 60px; }

    /* ── Orders Grid ── */
    .adm-orders-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 18px;
    }

    /* ── Order Card ── */
    .adm-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px; padding: 20px;
      transition: transform 0.18s, box-shadow 0.18s;
      animation: adm-slideIn 0.3s ease;
      position: relative;
    }
    @keyframes adm-slideIn {
      from { opacity: 0; transform: translateY(-10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .adm-card.status-new      { border-left: 3px solid var(--accent); }
    .adm-card.status-accepted { border-left: 3px solid var(--green); }
    .adm-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.3); }

    .adm-card-top {
      display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px;
    }
    .adm-card-name { font-size: 1rem; font-weight: 700; }
    .adm-card-phone { font-size: 0.75rem; color: var(--muted); margin-top: 3px; }
    .adm-card-id {
      font-size: 0.68rem; color: var(--muted); font-family: monospace;
      background: rgba(210,4,45,0.05); padding: 3px 8px; border-radius: 6px;
    }

    .adm-card-items {
      background: rgba(0,0,0,0.25); border-radius: 10px;
      padding: 10px 13px; margin-bottom: 14px;
    }
    .adm-card-item-row {
      display: flex; justify-content: space-between;
      font-size: 0.82rem; padding: 3px 0;
      color: rgba(241,245,249,0.85);
      border-bottom: 1px solid rgba(210,4,45,0.04);
    }
    .adm-card-item-row:last-child { border-bottom: none; }
    .adm-card-item-row span:last-child { color: var(--accent); font-weight: 700; }

    .adm-card-footer {
      display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;
    }
    .adm-card-total { font-size: 1.05rem; font-weight: 700; color: var(--accent); }
    .adm-card-meta  { display: flex; align-items: center; gap: 8px; }
    .adm-pay-badge {
      font-size: 0.68rem; font-weight: 700; padding: 3px 9px;
      border-radius: 20px; text-transform: uppercase; letter-spacing: 0.4px;
    }
    .adm-pay-cash   { background: rgba(34,197,94,0.15);  color: var(--green); }
    .adm-pay-upi    { background: rgba(56,189,248,0.15); color: var(--blue); }
    .adm-paid-badge { background: rgba(34,197,94,0.2); color: var(--green); border: 1px solid rgba(34,197,94,0.4); }
    .adm-card-time  { font-size: 0.7rem; color: var(--muted); }

    /* ── Card Buttons ── */
    .adm-card-btns { display: flex; gap: 10px; }
    .adm-btn {
      flex: 1; padding: 10px 0; border: none; border-radius: 10px;
      font-size: 0.82rem; font-weight: 700; font-family: 'DM Sans', sans-serif;
      cursor: pointer; transition: transform 0.12s, opacity 0.15s;
      display: flex; align-items: center; justify-content: center; gap: 6px;
    }
    .adm-btn:active { transform: scale(0.96); }
    .adm-btn-accept  { background: linear-gradient(135deg, #22c55e, #16a34a); color: #3a050c; }
    .adm-btn-decline { background: rgba(255,107,107,0.15); color: var(--red); border: 1px solid rgba(255,107,107,0.3); }
    .adm-btn-ready   { background: linear-gradient(135deg, #38bdf8, #0284c7); color: #3a050c; }
    .adm-btn-esp     { background: rgba(210,4,45,0.12); color: var(--purple); border: 1px solid rgba(210,4,45,0.25); font-size:0.75rem; }

    .adm-esp-note {
      margin-top: 10px; padding: 8px 12px;
      background: rgba(210,4,45,0.06); border: 1px dashed rgba(210,4,45,0.25);
      border-radius: 8px; font-size: 0.7rem; color: var(--purple);
      display: flex; align-items: center; gap: 6px;
    }

    /* ── Empty State ── */
    .adm-empty {
      text-align: center; padding: 60px 20px; color: var(--muted);
      grid-column: 1 / -1;
    }
    .adm-empty-icon { font-size: 2.5rem; margin-bottom: 12px; opacity: 0.4; }
    .adm-empty-text { font-size: 0.9rem; }

    /* ── Revenue Page ── */
    .adm-revenue-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px;
      margin-bottom: 32px;
    }
    .adm-rev-stat {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 16px; padding: 22px 20px;
      display: flex; align-items: center; gap: 16px;
    }
    .adm-rev-icon {
      font-size: 1.6rem; width: 52px; height: 52px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
    }
    .adm-rev-icon.yellow { background: rgba(210,4,45,0.12); }
    .adm-rev-icon.green  { background: rgba(34,197,94,0.12); }
    .adm-rev-icon.blue   { background: rgba(56,189,248,0.12); }
    .adm-rev-icon.red    { background: rgba(255,107,107,0.12); }
    .adm-rev-num  { font-size: 1.7rem; font-weight: 700; line-height: 1; }
    .adm-rev-label{ font-size: 0.72rem; color: var(--muted); margin-top: 4px; text-transform: uppercase; letter-spacing: 0.5px; }

    /* ── Order History Table ── */
    .adm-table-wrap {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 16px; overflow: hidden;
    }
    .adm-table-head {
      padding: 18px 20px; border-bottom: 1px solid var(--border);
      font-family: 'Playfair Display', serif; font-size: 1rem; font-weight: 700;
    }
    table { width: 100%; border-collapse: collapse; }
    th {
      padding: 12px 18px; text-align: left;
      font-size: 0.72rem; font-weight: 700; color: var(--muted);
      text-transform: uppercase; letter-spacing: 0.5px;
      border-bottom: 1px solid var(--border);
    }
    td {
      padding: 13px 18px; font-size: 0.85rem;
      border-bottom: 1px solid rgba(210,4,45,0.04);
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: rgba(210,4,45,0.02); }
    .adm-status-pill {
      font-size: 0.7rem; font-weight: 700; padding: 3px 9px;
      border-radius: 20px; text-transform: uppercase;
    }
    .pill-new      { background: rgba(210,4,45,0.15);  color: var(--accent); }
    .pill-accepted { background: rgba(34,197,94,0.15);   color: var(--green); }
    .pill-ready    { background: rgba(56,189,248,0.15);  color: var(--blue); }
    .pill-declined { background: rgba(255,107,107,0.15); color: var(--red); }

    /* ── New Order Popup ── */
    .adm-popup-overlay {
      position: fixed; inset: 0; z-index: 500;
      background: rgba(0,0,0,0.65); backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      animation: adm-fadeIn 0.2s ease;
    }
    @keyframes adm-fadeIn { from{opacity:0} to{opacity:1} }
    .adm-popup {
      background: var(--surface2);
      border: 1px solid rgba(210,4,45,0.3);
      border-radius: 24px; padding: 36px 32px;
      max-width: 420px; width: 92%;
      box-shadow: 0 24px 80px rgba(0,0,0,0.7);
      animation: adm-popIn 0.3s cubic-bezier(0.34,1.56,0.64,1);
      text-align: center;
    }
    @keyframes adm-popIn {
      from{opacity:0;transform:scale(0.82)} to{opacity:1;transform:scale(1)}
    }
    .adm-popup-bell { font-size: 3.5rem; animation: adm-ring 0.4s ease infinite alternate; }
    @keyframes adm-ring {
      from{transform:rotate(-18deg)} to{transform:rotate(18deg)}
    }
    .adm-popup-title {
      font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 900;
      color: var(--accent); margin: 14px 0 6px;
    }
    .adm-popup-sub { color: var(--muted); font-size: 0.85rem; margin-bottom: 22px; }
    .adm-popup-info {
      background: rgba(0,0,0,0.3); border-radius: 14px;
      padding: 16px; text-align: left; margin-bottom: 20px;
    }
    .adm-popup-customer { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
    .adm-popup-items    { font-size: 0.8rem; color: rgba(241,245,249,0.7); margin-bottom: 10px; line-height: 1.7; }
    .adm-popup-total    { font-size: 1.1rem; font-weight: 700; color: var(--accent); }
    .adm-popup-btns     { display: flex; gap: 10px; }
    .adm-popup-accept {
      flex: 2; padding: 13px;
      background: linear-gradient(135deg, #22c55e, #16a34a);
      border: none; border-radius: 12px;
      color: #3a050c; font-size: 0.95rem; font-weight: 800;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
      transition: transform 0.12s;
    }
    .adm-popup-accept:active { transform: scale(0.97); }
    .adm-popup-decline {
      flex: 1; padding: 13px;
      background: rgba(255,107,107,0.12);
      border: 1px solid rgba(255,107,107,0.3);
      border-radius: 12px; color: var(--red);
      font-size: 0.9rem; font-weight: 700;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
    }

    @media (max-width: 768px) {
      .adm-header { padding: 0 16px; }
      .adm-nav    { padding: 0 12px; overflow-x: auto; }
      .adm-page   { padding: 16px; }
      .adm-revenue-grid { grid-template-columns: 1fr 1fr; }
    }
  `;
  document.head.appendChild(style);
};

import { COLORS, FONTS } from "../constants/colors";

// ── Global Style Injector ─────────────────────────────────────────────────────
export const injectStyles = () => {
  if (document.getElementById("sns-global-styles")) return; // prevent duplicate injection
  const style = document.createElement("style");
  style.id = "sns-global-styles";
  style.textContent = `
    ${FONTS}
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${COLORS.bg}; font-family: 'Nunito', sans-serif; color: ${COLORS.text}; }

    /* ── Root ── */
    .sns-root {
      min-height: 100vh;
      background: ${COLORS.bg};
      background-image:
        radial-gradient(ellipse at 20% 10%, rgba(210,4,45,0.12) 0%, transparent 55%),
        radial-gradient(ellipse at 80% 80%, rgba(210,4,45,0.07) 0%, transparent 55%);
    }

    /* ── Header ── */
    .sns-header {
      position: sticky; top: 0; z-index: 100;
      background: linear-gradient(135deg, #FFF299 0%, #FFEB85 40%, #FFF299 100%);
      border-bottom: 1.5px solid rgba(210,4,45,0.25);
      box-shadow: 0 4px 32px rgba(210,4,45,0.25);
      padding: 0 16px;
    }
    .sns-header-inner {
      max-width: 480px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 0;
    }
    .sns-logo {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem; font-weight: 900;
      background: linear-gradient(90deg, #D2042D, #ff4d6d, #b00325);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px; line-height: 1; text-shadow: none;
    }
    .sns-logo-sub {
      font-family: 'Nunito', sans-serif;
      font-size: 0.62rem; font-weight: 700;
      color: rgba(210,4,45,0.7);
      letter-spacing: 3px; text-transform: uppercase;
      -webkit-text-fill-color: rgba(210,4,45,0.7);
      display: block; margin-top: 2px;
    }
    .sns-cart-btn {
      position: relative;
      background: linear-gradient(135deg, #D2042D, #ff4d6d);
      border: none; border-radius: 50px;
      padding: 8px 16px; font-size: 0.85rem; font-weight: 800;
      color: #FFF299; cursor: pointer;
      display: flex; align-items: center; gap: 6px;
      transition: transform 0.15s, box-shadow 0.15s;
    }
    .sns-cart-btn:active { transform: scale(0.96); }
    .sns-cart-badge {
      background: #FFF299; color: #D2042D;
      border-radius: 50%; width: 18px; height: 18px;
      font-size: 0.7rem; font-weight: 900;
      display: flex; align-items: center; justify-content: center;
    }

    /* ── Search ── */
    .sns-search-wrap {
      max-width: 480px; margin: 0 auto;
      padding: 14px 16px 10px;
    }
    .sns-search {
      width: 100%; padding: 11px 16px 11px 42px;
      background: rgba(210,4,45,0.1);
      border: 1.5px solid rgba(210,4,45,0.25);
      border-radius: 50px; color: ${COLORS.text};
      font-size: 0.95rem; font-family: 'Nunito', sans-serif;
      outline: none; transition: border-color 0.2s, background 0.2s;
    }
    .sns-search:focus { border-color: #b00325; background: rgba(210,4,45,0.16); }
    .sns-search::placeholder { color: ${COLORS.muted}; }
    .sns-search-icon {
      position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
      font-size: 1rem; pointer-events: none;
    }
    .sns-search-container { position: relative; }

    /* ── Category Grid ── */
    .sns-categories {
      max-width: 480px; margin: 0 auto;
      padding: 8px 16px 24px;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .sns-cat-card {
      position: relative; border-radius: 18px;
      overflow: hidden; cursor: pointer;
      aspect-ratio: 1 / 0.75;
      border: 1.5px solid rgba(210,4,45,0.08);
      transition: transform 0.18s, box-shadow 0.18s;
      -webkit-tap-highlight-color: transparent;
    }
    .sns-cat-card:active { transform: scale(0.97); }
    .sns-cat-card:hover { transform: scale(1.025); box-shadow: 0 8px 32px rgba(0,0,0,0.4); }
    .sns-cat-img {
      width: 100%; height: 100%; object-fit: cover;
      filter: brightness(0.5) saturate(1.2);
      transition: filter 0.2s, transform 0.3s;
    }
    .sns-cat-card:hover .sns-cat-img { filter: brightness(0.6) saturate(1.4); transform: scale(1.05); }
    .sns-cat-overlay {
      position: absolute; inset: 0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      padding: 12px;
    }
    .sns-cat-emoji { font-size: 2rem; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.5)); }
    .sns-cat-name {
      font-family: 'Playfair Display', serif;
      font-size: 0.95rem; font-weight: 700;
      color: #3a050c; text-align: center;
      text-shadow: 0 2px 8px rgba(0,0,0,0.8);
      margin-top: 6px; line-height: 1.2;
    }
    .sns-cat-count {
      font-size: 0.7rem; font-weight: 700;
      color: rgba(210,4,45,0.7);
      margin-top: 3px;
      background: rgba(0,0,0,0.35); border-radius: 20px;
      padding: 2px 8px;
    }

    /* ── Menu Page ── */
    .sns-menu-page { max-width: 480px; margin: 0 auto; padding-bottom: 100px; }
    .sns-back-btn {
      position: sticky; top: 62px; z-index: 50;
      display: flex; align-items: center; gap: 8px;
      background: transparent; border: none;
      color: #b00325; font-size: 0.95rem; font-weight: 700;
      font-family: 'Nunito', sans-serif;
      cursor: pointer; padding: 14px 16px 4px;
      -webkit-tap-highlight-color: transparent;
    }
    .sns-cat-banner {
      margin: 0 16px 18px; border-radius: 20px;
      overflow: hidden; position: relative; height: 140px;
    }
    .sns-cat-banner img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.45); }
    .sns-cat-banner-text {
      position: absolute; inset: 0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
    }
    .sns-cat-banner-text .emoji { font-size: 2.5rem; }
    .sns-cat-banner-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem; font-weight: 900; color: #3a050c;
      text-shadow: 0 2px 12px rgba(0,0,0,0.7);
    }

    /* ── Menu Items ── */
    .sns-items { padding: 0 16px; display: flex; flex-direction: column; gap: 12px; }
    .sns-item-card {
      background: ${COLORS.card};
      border: 1.5px solid ${COLORS.border};
      border-radius: 16px; padding: 14px;
      display: flex; align-items: center; gap: 12px;
      transition: border-color 0.2s, background 0.2s;
    }
    .sns-item-card:hover { border-color: rgba(210,4,45,0.4); background: ${COLORS.cardHover}; }
    .sns-item-info { flex: 1; }
    .sns-item-name { font-weight: 800; font-size: 0.95rem; color: ${COLORS.text}; }
    .sns-item-desc { font-size: 0.78rem; color: ${COLORS.muted}; margin-top: 2px; }
    .sns-item-price { font-weight: 900; font-size: 1rem; color: #D2042D; margin-top: 4px; }
    .sns-item-add {
      background: linear-gradient(135deg, #b00325, #D2042D);
      border: none; border-radius: 50px;
      padding: 8px 16px; font-size: 0.82rem; font-weight: 800;
      color: #3a050c; cursor: pointer; white-space: nowrap;
      transition: transform 0.12s, box-shadow 0.12s;
      -webkit-tap-highlight-color: transparent;
    }
    .sns-item-add:active { transform: scale(0.94); }
    .sns-item-qty { display: flex; align-items: center; gap: 8px; }
    .sns-qty-btn {
      width: 28px; height: 28px; border-radius: 50%;
      border: 1.5px solid #b00325; background: transparent;
      color: #b00325; font-size: 1.1rem; font-weight: 900;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: background 0.12s, color 0.12s;
      -webkit-tap-highlight-color: transparent;
    }
    .sns-qty-btn:active { background: #b00325; color: #3a050c; }
    .sns-qty-num { font-weight: 900; font-size: 0.95rem; color: ${COLORS.text}; min-width: 18px; text-align: center; }

    /* ── Cart Drawer ── */
    .sns-cart-overlay {
      position: fixed; inset: 0; z-index: 200;
      background: rgba(0,0,0,0.6); backdrop-filter: blur(4px);
    }
    .sns-cart-drawer {
      position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
      width: 100%; max-width: 480px; z-index: 201;
      background: #FFF299;
      border-radius: 24px 24px 0 0;
      border-top: 1.5px solid rgba(210,4,45,0.3);
      padding: 20px 20px 0;
      max-height: 80vh; overflow-y: auto;
      box-shadow: 0 -8px 40px rgba(210,4,45,0.3);
    }
    .sns-cart-handle { width: 40px; height: 4px; background: rgba(210,4,45,0.3); border-radius: 2px; margin: 0 auto 16px; }
    .sns-cart-title { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 900; margin-bottom: 16px; }
    .sns-cart-item {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 0; border-bottom: 1px solid rgba(210,4,45,0.07);
    }
    .sns-cart-item-name { flex: 1; font-weight: 700; font-size: 0.9rem; }
    .sns-cart-item-price { color: #D2042D; font-weight: 800; font-size: 0.9rem; }
    .sns-cart-total {
      display: flex; justify-content: space-between; align-items: center;
      padding: 16px 0 8px; font-weight: 900; font-size: 1.1rem;
    }
    .sns-checkout-btn {
      width: 100%; padding: 15px;
      background: linear-gradient(135deg, #D2042D, #ff4d6d);
      border: none; border-radius: 16px;
      color: #FFF299; font-size: 1rem; font-weight: 900;
      font-family: 'Nunito', sans-serif;
      cursor: pointer; margin-bottom: 20px;
      transition: transform 0.12s;
    }
    .sns-checkout-btn:active { transform: scale(0.98); }
    .sns-empty-cart { text-align: center; color: ${COLORS.muted}; padding: 30px 0; font-size: 0.95rem; }

    /* ── Onboarding ── */
    .sns-onboard {
      min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center; padding: 24px;
      background: ${COLORS.bg};
      background-image:
        radial-gradient(ellipse at 30% 20%, rgba(210,4,45,0.18) 0%, transparent 60%),
        radial-gradient(ellipse at 70% 80%, rgba(210,4,45,0.1) 0%, transparent 55%);
    }
    .sns-onboard-logo {
      font-family: 'Playfair Display', serif;
      font-size: 3rem; font-weight: 900;
      background: linear-gradient(90deg, #D2042D, #ff4d6d, #b00325);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; text-align: center; line-height: 1;
    }
    .sns-onboard-tag {
      color: rgba(210,4,45,0.6); font-size: 0.7rem;
      letter-spacing: 4px; text-transform: uppercase;
      font-weight: 700; text-align: center; margin: 6px 0 32px;
    }
    .sns-onboard-card {
      width: 100%; max-width: 380px;
      background: rgba(255,242,153,0.95);
      border: 1.5px solid rgba(210,4,45,0.25);
      border-radius: 24px; padding: 28px 24px;
      box-shadow: 0 8px 40px rgba(210,4,45,0.25);
    }
    .sns-onboard-card h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem; font-weight: 900; margin-bottom: 4px; color: #3a050c;
    }
    .sns-onboard-card p { color: ${COLORS.muted}; font-size: 0.85rem; margin-bottom: 22px; }
    .sns-input-label { font-size: 0.78rem; font-weight: 800; color: #b00325; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; display: block; }
    .sns-input {
      width: 100%; padding: 12px 16px;
      background: rgba(210,4,45,0.08);
      border: 1.5px solid rgba(210,4,45,0.22);
      border-radius: 12px; color: #3a050c;
      font-size: 1rem; font-family: 'Nunito', sans-serif;
      outline: none; transition: border-color 0.2s;
      margin-bottom: 16px;
    }
    .sns-input:focus { border-color: #b00325; }
    .sns-input::placeholder { color: ${COLORS.muted}; }
    .sns-start-btn {
      width: 100%; padding: 14px;
      background: linear-gradient(135deg, #D2042D, #ff4d6d);
      border: none; border-radius: 14px;
      color: #FFF299; font-size: 1rem; font-weight: 900;
      font-family: 'Nunito', sans-serif; cursor: pointer;
      transition: transform 0.12s, box-shadow 0.12s;
    }
    .sns-start-btn:hover { box-shadow: 0 4px 24px rgba(210,4,45,0.3); }
    .sns-start-btn:active { transform: scale(0.98); }

    /* ── Payment Modal ── */
    .sns-modal-overlay {
      position: fixed; inset: 0; z-index: 300;
      background: rgba(0,0,0,0.7); backdrop-filter: blur(6px);
      display: flex; align-items: flex-end; justify-content: center;
    }
    .sns-modal {
      width: 100%; max-width: 480px;
      background: #FFF299;
      border-radius: 24px 24px 0 0;
      border-top: 1.5px solid rgba(210,4,45,0.3);
      padding: 24px 24px 36px;
      box-shadow: 0 -8px 40px rgba(210,4,45,0.4);
    }
    .sns-modal h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 900; margin-bottom: 6px; }
    .sns-modal p { color: ${COLORS.muted}; font-size: 0.85rem; margin-bottom: 22px; }
    .sns-pay-opt {
      display: flex; align-items: center; gap: 14px;
      padding: 16px; border-radius: 16px;
      border: 2px solid rgba(210,4,45,0.2);
      margin-bottom: 12px; cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      -webkit-tap-highlight-color: transparent;
    }
    .sns-pay-opt:active { background: rgba(210,4,45,0.08); }
    .sns-pay-opt.cash { border-color: #4ade80; }
    .sns-pay-opt.online { border-color: #38bdf8; }
    .sns-pay-icon { font-size: 2rem; }
    .sns-pay-info h4 { font-weight: 800; font-size: 0.95rem; }
    .sns-pay-info p { font-size: 0.78rem; color: ${COLORS.muted}; margin: 0; }

    /* ── Thank You ── */
    .sns-thankyou {
      min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      padding: 24px; text-align: center;
      background: ${COLORS.bg};
      background-image:
        radial-gradient(ellipse at 50% 40%, rgba(210,4,45,0.18) 0%, transparent 65%);
    }
    .sns-ty-emoji { font-size: 4rem; animation: bounce 0.6s ease; }
    @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
    .sns-ty-title {
      font-family: 'Playfair Display', serif;
      font-size: 2rem; font-weight: 900; margin: 16px 0 8px;
      background: linear-gradient(90deg, #D2042D, #ff4d6d);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .sns-ty-name { font-size: 1.2rem; color: #b00325; font-weight: 800; margin-bottom: 12px; }
    .sns-ty-note {
      background: rgba(255,242,153,0.95);
      border: 1.5px solid rgba(210,4,45,0.25);
      border-radius: 18px; padding: 20px 24px;
      max-width: 320px; margin: 20px auto 0;
      font-size: 0.95rem; font-weight: 600; color: ${COLORS.muted};
      line-height: 1.6;
    }
    .sns-ty-note span { color: #D2042D; font-weight: 800; }

    /* ── Search Results ── */
    .sns-search-banner {
      max-width: 480px; margin: 0 auto;
      padding: 0 16px 8px;
      font-size: 0.82rem; color: ${COLORS.muted}; font-weight: 700;
    }

    /* ── Bestseller Badge ── */
    .sns-best-badge {
      display: inline-block;
      background: linear-gradient(90deg, #D2042D, #ff4d6d);
      color: #FFF299; border-radius: 6px;
      font-size: 0.62rem; font-weight: 900;
      padding: 1px 6px; margin-left: 6px;
      vertical-align: middle; letter-spacing: 0.5px;
    }

    /* ── Section Heading ── */
    .sns-section-head {
      font-family: 'Playfair Display', serif;
      font-size: 1rem; font-weight: 900; padding: 10px 16px 6px;
      max-width: 480px; margin: 0 auto; color: rgba(210,4,45,0.7);
    }
  `;
  document.head.appendChild(style);
};

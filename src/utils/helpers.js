import { menuData } from "../constants/menuData";

// ── Helpers ───────────────────────────────────────────────────────────────────
const bestsellerNames = menuData.bestsellers.items.map((i) => i.name.toLowerCase());

export const isBestseller = (name) => bestsellerNames.includes(name.toLowerCase());

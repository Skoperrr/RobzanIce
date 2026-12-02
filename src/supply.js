import { SITE_CONFIG, products } from "./config.js";

export function whatsappUrl(message) {
  const url = new URL(
    "https://wa.me/" + SITE_CONFIG.whatsapp.replace(/\D/g, ""),
  );
  url.searchParams.set("text", message);
  return url.href;
}

export function recommendBags(mode, people, hours = 4) {
  const count = Number(people);
  const duration = Number(hours);
  if (!Number.isInteger(count) || count < 1 || count > 100000) return null;
  if (
    mode === "event" &&
    (!Number.isFinite(duration) || duration < 1 || duration > 24)
  )
    return null;
  const target = Math.max(
    2,
    Math.ceil(count * (mode === "event" ? duration * 0.15 : 0.5)),
  );
  // A remainder of one needs one fewer 10kg bag and an 11kg combination.
  const packs = { "10kg": Math.floor(target / 10) };
  const remainder = target % 10;
  if (remainder === 1) packs["10kg"] -= 1;
  const tail = [
    [],
    [5, 3, 3],
    [2],
    [3],
    [2, 2],
    [5],
    [3, 3],
    [5, 2],
    [5, 3],
    [5, 2, 2],
  ][remainder];
  for (const size of tail) packs[size + "kg"] = (packs[size + "kg"] || 0) + 1;
  if (!packs["10kg"]) delete packs["10kg"];
  const total = Object.entries(packs).reduce(
    (sum, [id, qty]) => sum + parseInt(id) * qty,
    0,
  );
  return { target, total, packs };
}

export function orderLines(quantities) {
  return products
    .filter((p) => Number(quantities[p.id]) > 0)
    .map((p) => quantities[p.id] + " × " + p.title.toLowerCase());
}

export function orderMessage(quantities, suburb, urgent, note) {
  return [
    "Hello ROBZAN Ice Cubes, I would like to request an order.",
    ...orderLines(quantities),
    "Delivery suburb: " + suburb.trim(),
    "Urgent delivery: " + (urgent ? "Yes" : "No"),
    note,
    "Please confirm stock, pricing and a delivery slot.",
  ]
    .filter(Boolean)
    .join("\n");
}

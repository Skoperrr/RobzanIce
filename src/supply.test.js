import assert from "node:assert/strict";
import test from "node:test";
import {
  recommendBags,
  orderMessage,
  orderLines,
  whatsappUrl,
} from "./supply.js";
import { SITE_CONFIG } from "./config.js";

test("event and daily-cover estimates use the selected mode and inputs", () => {
  assert.deepEqual(recommendBags("event", 50, 4), {
    target: 30,
    total: 30,
    packs: { "10kg": 3 },
  });
  assert.equal(recommendBags("venue", 50).total, 25);
  assert.equal(recommendBags("event", 1, 1).total, 2);
  assert.equal(recommendBags("venue", 22).total, 11);
});

test("recommended pack mix exactly meets each whole-kilogram target with minimal bag count", () => {
  const minBags = [0, Infinity];
  for (let kg = 2; kg <= 500; kg++) {
    minBags[kg] =
      1 +
      Math.min(
        ...[2, 3, 5, 10].filter((s) => s <= kg).map((s) => minBags[kg - s]),
      );
    const { total, packs } = recommendBags("venue", kg * 2);
    assert.equal(total, kg);
    assert.equal(
      Object.values(packs).reduce((a, b) => a + b, 0),
      minBags[kg],
    );
    assert.ok(Object.values(packs).every((n) => n > 0 && Number.isInteger(n)));
  }
});
test("invalid and out-of-range calculator inputs have no order action", () => {
  for (const input of ["", null, -1, 2.1, 100001, NaN])
    assert.equal(recommendBags("event", input, 3), null);
  for (const hours of [0, "", -1, 25, Infinity])
    assert.equal(recommendBags("event", 8, hours), null);
});
test("WhatsApp preserves exact quantities, suburb, urgency and estimate", () => {
  const items = { "5kg": 3, cocktail: 2, "2kg": 0 };
  assert.deepEqual(orderLines(items), ["3 × 5kg ice bag", "2 × cocktail ice"]);
  const msg = orderMessage(
    items,
    "  Randburg & surrounds ",
    true,
    "Estimated need 15 kg",
  );
  const url = new URL(whatsappUrl(msg));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/" + SITE_CONFIG.whatsapp);
  assert.equal(url.searchParams.get("text"), msg);
  assert.match(
    msg,
    /Delivery suburb: Randburg & surrounds\nUrgent delivery: Yes/,
  );
  assert.match(msg, /Estimated need 15 kg/);
});

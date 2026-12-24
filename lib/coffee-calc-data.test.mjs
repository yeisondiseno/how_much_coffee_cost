import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FALLBACK_RATES,
  getCupCount,
  getCupPrice,
  getHabitCost,
  pickRates,
} from "./coffee-calc-data.ts";

test("pickRates rejects missing, zero or non-numeric rates", () => {
  assert.deepEqual(pickRates({ ...FALLBACK_RATES, XYZ: 9 }), FALLBACK_RATES);
  assert.equal(pickRates(undefined), null);
  assert.equal(pickRates({ ...FALLBACK_RATES, ARS: undefined }), null);
  assert.equal(pickRates({ ...FALLBACK_RATES, ARS: 0 }), null);
  assert.equal(pickRates({ ...FALLBACK_RATES, ARS: "1629" }), null);
});

test("getCupPrice uses the visitor's price only when it is positive", () => {
  assert.equal(getCupPrice("latte", "USD", "", FALLBACK_RATES), 5);
  assert.equal(getCupPrice("latte", "USD", "0", FALLBACK_RATES), 5);
  assert.equal(getCupPrice("latte", "USD", "-2", FALLBACK_RATES), 5);
  assert.equal(getCupPrice("latte", "COP", "9000", FALLBACK_RATES), 9000);
});

test("getCupCount and getHabitCost", () => {
  assert.equal(getCupCount(50, 5), 10);
  assert.equal(getCupCount(49.99, 5), 9);
  assert.equal(getCupCount(0.3, 0.1), 3);
  assert.deepEqual(getHabitCost(6, 5), { month: 130, year: 1560 });
});

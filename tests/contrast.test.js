import { test } from "node:test";
import assert from "node:assert/strict";

const palette = { green: "#75DD02", ink: "#0C1014", white: "#FFFFFF", gray: "#666666" };

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("ink on white passes AAA", () => assert.ok(contrast(palette.ink, palette.white) >= 7));
test("gray on white passes AA", () => assert.ok(contrast(palette.gray, palette.white) >= 4.5));
test("ink on green passes AA", () => assert.ok(contrast(palette.ink, palette.green) >= 4.5));
test("green on white fails AA", () => assert.ok(contrast(palette.green, palette.white) < 4.5));

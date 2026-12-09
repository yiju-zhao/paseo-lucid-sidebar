import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PluginTheme } from "@getpaseo/plugin";
import { makePalette, mixHex } from "../client/palette";

const theme = (surface0: string, surface2: string, foreground: string): PluginTheme => ({
  colors: {
    surface0,
    surface1: surface0,
    surface2,
    border: "#dddddd",
    foreground,
    foregroundMuted: "#777777",
    accent: "#3366ff",
    accentForeground: "#ffffff",
    statusSuccess: "#22aa55",
    statusWarning: "#cc8800",
    statusDanger: "#dd3333",
  },
});

const OPAQUE = /^#[0-9a-f]{6}$/;

describe("mixHex", () => {
  it("blends two colors into an opaque one", () => {
    assert.equal(mixHex("#000000", "#ffffff", 0.5), "#808080");
    assert.equal(mixHex("#ffffff", "#000000", 0), "#ffffff");
    assert.equal(mixHex("#fff", "#000", 1), "#000000");
  });

  it("keeps the base when a color is not hex", () => {
    assert.equal(mixHex("var(--x)", "#000000", 0.5), "var(--x)");
  });
});

describe("makePalette", () => {
  it("gives an unknown theme opaque sidebar fills, so hover buttons hide what is under them", () => {
    const palette = makePalette(theme("#faf8f5", "#f1eee9", "#2b2a28"));
    for (const color of [palette.backdrop, palette.hover, palette.selected, palette.extraMuted])
      assert.match(color, OPAQUE);
    // A light sidebar takes the control color, as in the app's theme builder.
    assert.equal(palette.backdrop, "#f1eee9");
    assert.notEqual(palette.hover, palette.backdrop);
  });

  it("reads the app's CSS variables on web, falling back to the computed colors", () => {
    const palette = makePalette(theme("#ffffff", "#f4f4f5", "#09090b"), { cssVariables: true });
    assert.equal(palette.hover, "var(--colors-surface-sidebar-hover, #e5e5e6)");
    assert.equal(palette.backdrop, "var(--colors-surface-sidebar, #f4f4f5)");
    assert.equal(palette.pressed, palette.selected);
  });
});

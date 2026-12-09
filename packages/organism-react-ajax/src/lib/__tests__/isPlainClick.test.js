import { describe, expect, it } from "bun:test";
import isPlainClick from "../isPlainClick";

const anchor = ({ target = "", download = false } = {}) => ({
  target,
  hasAttribute: (name) => "download" === name && download,
});
const click = (over = {}) => ({
  button: 0,
  metaKey: false,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
  defaultPrevented: false,
  ...over,
});

describe("isPlainClick", () => {
  it("accepts a plain left click on a same-tab link", () => {
    expect(isPlainClick(click(), anchor())).toBe(true);
    expect(isPlainClick(click(), anchor({ target: "_self" }))).toBe(true);
    expect(isPlainClick(click({ button: undefined }), null)).toBe(true);
  });

  it("leaves modified, non-primary, prevented, targeted and download clicks to the browser", () => {
    expect(isPlainClick(click({ metaKey: true }), anchor())).toBe(false);
    expect(isPlainClick(click({ ctrlKey: true }), anchor())).toBe(false);
    expect(isPlainClick(click({ shiftKey: true }), anchor())).toBe(false);
    expect(isPlainClick(click({ altKey: true }), anchor())).toBe(false);
    expect(isPlainClick(click({ button: 1 }), anchor())).toBe(false);
    expect(isPlainClick(click({ defaultPrevented: true }), anchor())).toBe(false);
    expect(isPlainClick(click(), anchor({ target: "_blank" }))).toBe(false);
    expect(isPlainClick(click(), anchor({ download: true }))).toBe(false);
  });
});

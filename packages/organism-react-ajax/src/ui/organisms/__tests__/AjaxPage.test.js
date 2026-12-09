import * as React from "react";
import { describe, expect, it } from "bun:test";
import { render, act } from "reshow-unit";

import AjaxPage from "../AjaxPage";

const Item = ({ id }) => <div data-item={id}>item {id}</div>;
let mounts = 0;
const Counter = ({ id }) => {
  React.useEffect(() => {
    mounts++;
  }, []);
  return <span>{id}</span>;
};

describe("AjaxPage Test", () => {
  it("renders the theme without props as before", async () => {
    const wrap = render(<AjaxPage themes={{ a: () => <b>a</b> }} themePath="a" />);
    await act();
    expect(wrap.html()).toContain("<b>a</b>");
  });

  it("passes themeProps to the theme and re-renders on change", async () => {
    const wrap = render(<AjaxPage themes={{ item: Item }} themePath="item" themeProps={{ id: 1 }} />);
    await act();
    expect(wrap.html()).toContain('data-item="1"');
    wrap.rerender(<AjaxPage themes={{ item: Item }} themePath="item" themeProps={{ id: 2 }} />);
    await act();
    expect(wrap.html()).toContain('data-item="2"');
  });

  it("remounts the same theme when themeKey changes", async () => {
    mounts = 0;
    const themes = { c: Counter };
    const wrap = render(<AjaxPage themes={themes} themePath="c" themeProps={{ id: 1 }} themeKey="1" />);
    await act();
    const first = mounts;
    wrap.rerender(<AjaxPage themes={themes} themePath="c" themeProps={{ id: 2 }} themeKey="2" />);
    await act();
    expect(mounts).toBeGreaterThan(first);
    expect(wrap.html()).toContain("<span>2</span>");
  });
});

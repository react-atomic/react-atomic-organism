import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

import AjaxLink from "../AjaxLink";

describe("AjaxLink Test", () => {
  it("basic test", () => {
    const wrap = render(<AjaxLink />);
    expect(wrap.html()).toContain("</a>");
  });
});

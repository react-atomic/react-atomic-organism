import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

import HoverDimmerCardView from "../HoverDimmerCardView";

describe("Test HoverDimmerCardView", () => {
  it("basic test", () => {
    const comp = <HoverDimmerCardView />;
    const wrap = render(comp);
    expect(wrap.html()).toContain("div");
  });
});

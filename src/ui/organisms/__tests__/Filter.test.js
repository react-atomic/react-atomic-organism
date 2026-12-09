//@ts-check
import { useRef, useEffect } from "react";
import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

import { Filter } from "../Filter";

describe("Test Filter Component", () => {
  it("basic test", () => {
    const Comp = () => <div />;
    const comp = <Filter component={Comp} />;
    const wrapper = render(comp);
    const html = wrapper.html();
    expect(html).toContain("div");
  });

  it("test ref", () => {
    const Comp = () => <div />;
    const FComp = () => {
      const el = useRef();
      useEffect(() => {
        expect(el.current != null).toBe(true);
      }, []);
      return <Filter component={Comp} ref={el} />;
    };
    const wrapper = render(<FComp />);
    const html = wrapper.html();
    expect(html).toContain("div");
  });
});

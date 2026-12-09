import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { render, act, cleanIt } from "reshow-unit";
import { ajaxDispatch } from "../../../stores/ajaxStore";
import AjaxLink from "../AjaxLink";

describe("AjaxLink click handling", () => {
  let requests;
  beforeEach(() => {
    requests = [];
    ajaxDispatch({
      transport: async (action) => {
        requests.push(action.params.url);
        return { text: "{}", response: { ok: true, status: 200 } };
      },
    });
  });
  afterEach(() => {
    ajaxDispatch({ transport: null, callback: null });
    cleanIt();
  });

  const clickLink = (wrap, init) => {
    const a = wrap.container.querySelector("a");
    const event = new window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0, ...init });
    a.dispatchEvent(event);
    return event;
  };

  it("handles a plain click via ajax", async () => {
    const wrap = render(<AjaxLink href="http://localhost:3000/a" updateUrl={false} ajax={true} scrollBack={false} />);
    let event;
    await act(() => (event = clickLink(wrap)), 10);
    expect(event.defaultPrevented).toBe(true);
    expect(requests).toHaveLength(1);
  });

  it("lets Cmd/Ctrl/middle clicks open natively and still calls onClick", async () => {
    let userClicks = 0;
    const wrap = render(
      <AjaxLink href="http://localhost:3000/a" ajax={true} onClick={() => userClicks++} />
    );
    const events = [];
    await act(() => {
      events.push(clickLink(wrap, { metaKey: true }));
      events.push(clickLink(wrap, { ctrlKey: true }));
      events.push(clickLink(wrap, { button: 1 }));
    }, 10);
    events.forEach((e) => expect(e.defaultPrevented).toBe(false));
    expect(requests).toHaveLength(0);
    expect(userClicks).toBe(3);
  });
});

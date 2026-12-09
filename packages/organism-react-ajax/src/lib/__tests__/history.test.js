import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { act, jsdom } from "reshow-unit";
import ajaxStore, { ajaxDispatch } from "../../stores/ajaxStore";
import { registerHistory, interceptLinks } from "../history";

const ORIGIN = "http://localhost:3000";

describe("registerHistory + interceptLinks", () => {
  let offHistory;
  let offLinks;
  let requests;
  let received;
  let cleanDom;

  beforeEach(() => {
    // happy-dom's preload window is about:blank (origin "null"); pushState
    // with an absolute URL throws there. Register a window with a real origin.
    cleanDom = jsdom(null, { url: ORIGIN + "/start" });
    requests = [];
    received = [];
    ajaxDispatch({
      transport: async (action) => {
        requests.push(action.params.url);
        return { text: JSON.stringify({ page: action.params.url }), response: { ok: true, status: 200 } };
      },
      callback: (json, _text, response) => {
        if (response) received.push(json.page);
      },
    });
    offHistory = registerHistory(window);
  });

  afterEach(() => {
    offLinks && offLinks();
    offHistory && offHistory();
    ajaxDispatch({ transport: null, callback: null });
    cleanDom && cleanDom();
  });

  it("pushes the URL and fetches the page JSON on ajaxGet with updateUrl", async () => {
    await act(() => ajaxDispatch("ajaxGet", { url: ORIGIN + "/next", updateUrl: true, scrollBack: false }), 10);
    expect(window.location.pathname).toBe("/next");
    expect(requests).toEqual([ORIGIN + "/next"]);
    expect(received).toEqual([ORIGIN + "/next"]);
  });

  it("re-fetches the restored URL on popstate without pushing", async () => {
    window.history.pushState({}, "", "/other");
    const length = window.history.length;
    await act(() => window.dispatchEvent(new window.PopStateEvent("popstate")), 10);
    expect(requests.map((u) => new URL(u).pathname)).toEqual(["/other"]);
    expect(window.history.length).toBe(length);
  });

  it("intercepts plain same-origin link clicks only", async () => {
    offLinks = interceptLinks({
      win: window,
      match: (url) => url.pathname !== "/skip",
      params: { scrollBack: false },
    });
    document.body.innerHTML = `
      <a id="go" href="/go"><span id="inner">go</span></a>
      <a id="skip" href="/skip">skip</a>
      <a id="ext" href="https://example.com/x">ext</a>
      <a id="hash" href="#top">hash</a>
      <a id="opt" href="/go" data-no-ajax>opt</a>`;
    const click = (id, init = {}) => {
      const event = new window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0, ...init });
      document.getElementById(id).dispatchEvent(event);
      return event;
    };
    const nav = (event) => event.preventDefault(); // keep jsdom from navigating
    document.addEventListener("click", nav);
    let ev;
    await act(() => (ev = click("inner")), 10);
    expect(requests).toEqual([ORIGIN + "/go"]);
    expect(window.location.pathname).toBe("/go");

    for (const id of ["skip", "ext", "hash", "opt"]) click(id);
    click("inner", { metaKey: true });
    await act(() => {}, 10);
    expect(requests).toHaveLength(1);
    document.removeEventListener("click", nav);
    expect(ev.defaultPrevented).toBe(true);
  });

  it("restores the previous urlDispatch on unregister", () => {
    const mine = ajaxStore.urlDispatch;
    offHistory();
    offHistory = null;
    expect(ajaxStore.urlDispatch).not.toBe(mine);
  });
});

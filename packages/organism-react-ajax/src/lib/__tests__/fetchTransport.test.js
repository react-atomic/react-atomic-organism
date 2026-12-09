import { describe, expect, it } from "bun:test";
import { createFetchTransport, withQuery } from "../fetchTransport";

const fakeResponse = (body, init = {}) => ({
  ok: init.ok !== false,
  status: init.status || 200,
  statusText: "OK",
  url: init.url || "",
  redirected: false,
  headers: new Map([["content-type", "application/json"]]),
  text: async () => body,
});

describe("fetchTransport", () => {
  it("GETs with the query appended, Accept JSON and same-origin credentials", async () => {
    const calls = [];
    const transport = createFetchTransport({
      fetch: async (url, init) => {
        calls.push({ url, init });
        return fakeResponse('{"a":1}');
      },
    });
    const result = await transport({
      type: "ajaxGet",
      params: { url: "/page#x", query: { "--r": 5, q: "a b", skip: undefined } },
    });
    expect(calls[0].url).toBe("/page?--r=5&q=a+b#x");
    expect(calls[0].init.method).toBe("GET");
    expect(calls[0].init.credentials).toBe("same-origin");
    expect(calls[0].init.headers.Accept).toBe("application/json");
    expect(result.text).toBe('{"a":1}');
    expect(result.response.ok).toBe(true);
    expect(result.response.headers["content-type"]).toBe("application/json");
  });

  it("sends a form body by default and JSON when the query holds objects", async () => {
    const calls = [];
    const transport = createFetchTransport({
      fetch: async (url, init) => {
        calls.push(init);
        return fakeResponse("{}");
      },
    });
    await transport({ type: "ajaxPost", params: { url: "/save", query: { a: 1 } } });
    await transport({ type: "ajaxPost", params: { url: "/save", method: "put", query: { a: { b: 1 } } } });
    expect(calls[0].method).toBe("POST");
    expect(calls[0].headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
    expect(calls[0].body).toBe("a=1");
    expect(calls[1].method).toBe("PUT");
    expect(calls[1].headers["Content-Type"]).toBe("application/json");
    expect(calls[1].body).toBe('{"a":{"b":1}}');
  });

  it("drops a request superseded by a newer one with the same id", async () => {
    const transport = createFetchTransport({
      fetch: (url, init) =>
        new Promise((resolve, reject) => {
          init.signal.addEventListener("abort", () => reject(new Error("aborted")));
          setTimeout(() => resolve(fakeResponse(url)), 5);
        }),
    });
    const first = transport({ type: "ajaxGet", params: { url: "/one", id: "page" } });
    const second = transport({ type: "ajaxGet", params: { url: "/two", id: "page" } });
    expect(await first).toBe(null);
    expect((await second).text).toBe("/two");
  });

  it("reports a network failure as a not-ok response", async () => {
    const transport = createFetchTransport({
      fetch: async () => {
        throw new Error("offline");
      },
    });
    const result = await transport({ type: "ajaxGet", params: { url: "/x" } });
    expect(result.response.ok).toBe(false);
    expect(result.response.status).toBe(0);
    expect(result.response.error).toBe("offline");
  });

  it("withQuery keeps existing params and the hash", () => {
    expect(withQuery("/a?x=1#h", { y: [1, 2] })).toBe("/a?x=1&y=1&y=2#h");
    expect(withQuery("/a", {})).toBe("/a");
  });
});

import { describe, expect, it, spyOn } from "bun:test";
import superagent from "superagent";

import worker from "../worker";

describe("Worker Test", () => {
  it("test pass method", () => {
    const callReq = {
      type: () => callReq,
      send: () => callReq,
      set: () => callReq,
      end: () => callReq,
    };
    const put = spyOn(superagent, "put").mockImplementation(() => callReq);
    worker.postMessage({
      type: "ajaxPost",
      params: {
        url: "http://localhost",
        method: "put",
      },
    });
    expect(put).toHaveBeenCalledTimes(1);
    put.mockRestore();
  });
});

import { describe, expect, it, spyOn } from "bun:test";

import DLog from "../dlog";

describe("Dlog Test", () => {
  it("pass empty", () => {
    const log = new DLog();
    log.info();
    [false, null, undefined].forEach((item) => log.info(item));
  });

  it("is not data set", () => {
    const consoleTable = spyOn(console, "table");
    const consoleInfo = spyOn(console, "info");
    const log = new DLog();
    log.info([0, 1, null, undefined, false]);
    expect(consoleTable).not.toHaveBeenCalled();
    expect(consoleInfo).toHaveBeenCalled();
    consoleTable.mockRestore();
    consoleInfo.mockRestore();
  });

  it("is not data set - another sample", () => {
    const consoleTable = spyOn(console, "table");
    const consoleInfo = spyOn(console, "info");
    const log = new DLog();
    log.info({
      0: { 0: 111, 1: 222 },
      1: "333",
    });
    expect(consoleTable).not.toHaveBeenCalled();
    expect(consoleInfo).toHaveBeenCalled();
    consoleTable.mockRestore();
    consoleInfo.mockRestore();
  });

  it("is data set", () => {
    const consoleTable = spyOn(console, "table");
    const consoleInfo = spyOn(console, "info");
    const log = new DLog();
    log.info({
      0: { a: 1 },
      1: { a: 2 },
    });
    expect(consoleTable).toHaveBeenCalled();
    expect(consoleInfo).toHaveBeenCalled();
    consoleTable.mockRestore();
    consoleInfo.mockRestore();
  });
});

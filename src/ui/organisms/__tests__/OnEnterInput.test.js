import { afterEach, describe, expect, it, mock } from "bun:test";
import {
  render,
  simulateEvent,
  screen,
  waitFor,
  cleanIt,
} from "reshow-unit";

import OnEnterInput from "../OnEnterInput";

describe("OnEnterInput test", () => {
  afterEach(() => cleanIt());

  it("simple test", async () => {
    const uTestOnEnter = mock((e) => {});
    const wrapper = render(<OnEnterInput role="dom" onEnter={uTestOnEnter} />);
    const dom = screen().getByRole("dom");
    const user = simulateEvent();
    await user.type(dom, "{enter}");
    await waitFor(() => {
      expect(uTestOnEnter).toHaveBeenCalled();
    });
  });
});

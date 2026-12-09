import { afterEach, describe, expect, it, mock } from "bun:test";
import {
  act,
  render,
  simulateEvent,
  screen,
  waitFor,
  cleanIt,
} from "reshow-unit";

import Checkbox from "../Checkbox";

describe("Test Checkbox Component", () => {
  afterEach(() => cleanIt());

  it("test without disabled", async () => {
    const uTestClick = mock(() => {});
    render(<Checkbox checked afterClick={uTestClick} label="foo" />);
    const user = simulateEvent();
    const checkbox = screen().getByLabelText("foo");
    expect(checkbox.checked).toBe(true);
    await act(() => user.click(checkbox), 30);
    await waitFor(() => {
      expect(uTestClick).toHaveBeenCalled();
      expect(checkbox.checked).toBe(false);
    });
  });

  it("test disabled", async () => {
    const uTestClick = mock(() => {});
    render(<Checkbox checked disabled afterClick={uTestClick} label="foo" />);
    const user = simulateEvent();
    const checkbox = screen().getByLabelText("foo");
    expect(checkbox.checked).toBe(true);
    await act(() => user.click(checkbox));
    await waitFor(() => {
      expect(uTestClick).not.toHaveBeenCalled();
      expect(checkbox.checked).toBe(true);
    });
  });
});

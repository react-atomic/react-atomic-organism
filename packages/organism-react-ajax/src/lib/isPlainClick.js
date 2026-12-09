// @ts-check

/**
 * True only for a plain left click that would navigate the current tab.
 * Modified clicks (Cmd/Ctrl/Shift/Alt), middle/right buttons, links opening
 * another browsing context and download links keep native browser behaviour,
 * so "open in new tab" and friends still work on ajax links.
 *
 * @param {{button?: number, metaKey?: boolean, ctrlKey?: boolean, shiftKey?: boolean, altKey?: boolean, defaultPrevented?: boolean}} event
 * @param {{target?: string, hasAttribute?: (name: string) => boolean}|null} [anchor]
 * @returns {boolean}
 */
const isPlainClick = (event, anchor) => {
  if (!event || event.defaultPrevented) return false;
  // Touch/synthetic events may carry no button: treat as primary.
  if (null != event.button && 0 !== event.button) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (anchor) {
    const target = anchor.target;
    if (target && "_self" !== target) return false;
    if (anchor.hasAttribute && anchor.hasAttribute("download")) return false;
  }
  return true;
};

export default isPlainClick;

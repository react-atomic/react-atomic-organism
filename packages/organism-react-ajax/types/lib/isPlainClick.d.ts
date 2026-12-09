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
declare const isPlainClick: (event: {
    button?: number;
    metaKey?: boolean;
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    defaultPrevented?: boolean;
}, anchor?: {
    target?: string;
    hasAttribute?: (name: string) => boolean;
} | null) => boolean;
export default isPlainClick;

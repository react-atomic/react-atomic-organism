import React from "react";
export type Component = import("reshow-build").Component;
export type AjaxLinkProps = {
    /**
     * Element to render (default "a").
     */
    component?: Component;
    /**
     * Target URL, wins over `path`.
     */
    href?: string;
    /**
     * Route path appended to the store baseUrl.
     */
    path?: string;
    /**
     * Push the URL into history (default true).
     */
    updateUrl?: boolean;
    /**
     * Disable random cache-busting param.
     */
    disableRandom?: boolean;
    /**
     * Force ajax on/off for this link; defaults to store state.
     */
    ajax?: boolean;
    /**
     * Standard anchor target; "_blank" keeps native behaviour.
     */
    target?: string;
    /**
     * Success callback (json, text, response).
     */
    callback?: Function;
    /**
     * Error callback.
     */
    errorCallback?: Function;
    /**
     * Scroll to top after navigation.
     */
    scrollBack?: boolean;
    /**
     * Click handler; return false to cancel navigation.
     */
    onClick?: Function;
    /**
     * Touch-start handler; `true` pre-warms the request.
     */
    onTouchStart?: (Function | boolean);
};
/**
 * An anchor (or any component) that routes clicks through the ajax store
 * instead of full page navigation. Cmd/Ctrl/Shift/middle clicks, "_blank"
 * targets and download links keep native browser behaviour.
 *
 * @type {React.ForwardRefExoticComponent<React.PropsWithoutRef<AjaxLinkProps> & React.RefAttributes<any>>}
 */
declare const AjaxLink: React.ForwardRefExoticComponent<React.PropsWithoutRef<AjaxLinkProps> & React.RefAttributes<any>>;
export default AjaxLink;

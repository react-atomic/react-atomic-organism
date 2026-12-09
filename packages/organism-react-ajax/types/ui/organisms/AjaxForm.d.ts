import React from "react";
export type Component = import("reshow-build").Component;
export type AjaxFormProps = {
    /**
     * Element to render (default "form").
     */
    component?: Component;
    /**
     * Submit URL, wins over `path`.
     */
    action?: string;
    /**
     * Route path appended to the store baseUrl.
     */
    path?: string;
    /**
     * Disable submit handling entirely.
     */
    stop?: boolean;
    /**
     * Push the URL into history after a GET submit (default false).
     */
    updateUrl?: boolean;
    /**
     * Success callback (json, text, response).
     */
    callback?: Function;
    /**
     * Error callback.
     */
    errorCallback?: Function;
    /**
     * Run before dispatch; return false to pause the submit.
     */
    beforeSubmit?: Function;
    /**
     * Run after dispatch.
     */
    afterSubmit?: Function;
};
/**
 * A form that submits through the ajax store (ajaxGet/ajaxPost) instead of a
 * full page load. Serializes with form-serialize-js; beforeSubmit can veto.
 *
 * @type {React.ForwardRefExoticComponent<React.PropsWithoutRef<AjaxFormProps> & React.RefAttributes<any>>}
 */
declare const AjaxForm: React.ForwardRefExoticComponent<React.PropsWithoutRef<AjaxFormProps> & React.RefAttributes<any>>;
export default AjaxForm;

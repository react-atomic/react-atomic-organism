export type ActionObject = import("reshow-flux-base").ActionObject;
export type StateMap = import("reshow-flux").StateMap;
export type nonWorker = Worker | typeof import("non-worker").default;
/**
 * @param {string} s
 * @returns {boolean}
 */
declare const hasUrl: (s: string) => boolean;
/**
 * Listen to worker messages: a "ready" message marks the worker usable;
 * anything else is re-dispatched to the store as a "callback" action.
 *
 * @param {Worker|nonWorker} worker A real Worker or the non-worker fake.
 * @returns {void}
 */
declare const initAjaxWorkerEvent: (worker: Worker | nonWorker) => void;
export type GetRawUrlProps = {
    url?: string;
    path?: string;
    baseUrl?: string;
};
/**
 * @typedef {object} GetRawUrlProps
 * @property {string} [url]
 * @property {string} [path]
 * @property {string} [baseUrl]
 */
/**
 * @param {GetRawUrlProps} props
 * @returns{string}
 */
declare const getRawUrl: (props: GetRawUrlProps) => string;
export type AjaxStore = {
    /**
     *   Overridable by registerHistory() (lib/history); pushes updateUrl targets
     *   into the browser history stack.
     */
    urlDispatch: (action: {
        type: string;
        url: string;
    }) => void;
};
declare const store: import("reshow-flux/types/ImmutableStore").StoreObject<import("reshow-flux/types/ImmutableStore").StateMap, import("reshow-flux-base/types/type").ActionObject> & import("reshow-flux/types/ImmutableStore").StoreObjectWithMap & AjaxStore, ajaxDispatch: import("reshow-flux-base").DispatchFunction<import("reshow-flux/types/ImmutableStore").StateMap, import("reshow-flux-base/types/type").ActionObject>;
export default store;
export { initAjaxWorkerEvent, ajaxDispatch, getRawUrl, hasUrl };

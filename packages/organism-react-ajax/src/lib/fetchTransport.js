// @ts-check

/**
 * window.fetch transport for ajaxStore: an alternative to the default web
 * worker + superagent path, for apps that already ship fetch and want no extra
 * request library. Enable it with `ajaxDispatch({ transport: fetchTransport })`
 * (or per request with `params.transport`).
 *
 * A transport receives the store action ({ type, params }) and resolves
 * `{ text, response }` exactly like the worker posts back, so callbacks,
 * errorCallback, clientRedirectTo and progress all behave the same.
 * Resolving `null` means "superseded, drop it" (a newer request with the same
 * `params.id` aborted this one).
 *
 * Not supported here (worker-only): `params.ini`, `params.workerCallback`,
 * `params.superagent`.
 */

/**
 * @typedef {object} TransportResult
 * @property {string} text
 * @property {{ok: boolean, status: number, statusText?: string, url?: string, redirected?: boolean, headers?: Record<string, string>, error?: string}} response
 */

/**
 * @typedef {(action: {type: string, params: Record<string, any>}) => Promise<TransportResult|null>} Transport
 */

const BODY_METHODS = { post: 1, put: 1, patch: 1, delete: 1 };

/**
 * @param {URLSearchParams} search
 * @param {string} key
 * @param {any} value
 */
const appendValue = (search, key, value) => {
  if (null == value) return;
  if (Array.isArray(value)) {
    value.forEach((v) => appendValue(search, key, v));
  } else if ("object" === typeof value) {
    search.append(key, JSON.stringify(value));
  } else {
    search.append(key, String(value));
  }
};

/**
 * @param {Record<string, any>|undefined} query
 * @returns {URLSearchParams}
 */
const toSearch = (query) => {
  const search = new URLSearchParams();
  if (query) {
    Object.keys(query).forEach((key) => appendValue(search, key, query[key]));
  }
  return search;
};

/**
 * @param {string} url
 * @param {Record<string, any>|undefined} query
 * @returns {string}
 */
export const withQuery = (url, query) => {
  const qs = toSearch(query).toString();
  if (!qs) return url;
  const hashAt = url.indexOf("#");
  const base = hashAt >= 0 ? url.slice(0, hashAt) : url;
  const hash = hashAt >= 0 ? url.slice(hashAt) : "";
  return base + (base.indexOf("?") >= 0 ? "&" : "?") + qs + hash;
};

/**
 * @param {Record<string, any>|undefined} query
 * @param {boolean|undefined} isSendJson
 */
const wantsJsonBody = (query, isSendJson) => {
  if (null != isSendJson) return !!isSendJson;
  return (
    !!query &&
    Object.keys(query).some((key) => null != query[key] && "object" === typeof query[key])
  );
};

/**
 * @param {object} [options]
 * @param {typeof fetch} [options.fetch] fetch implementation (defaults to the global one at call time)
 * @param {RequestCredentials} [options.credentials]
 * @returns {Transport}
 */
export const createFetchTransport = (options = {}) => {
  /** @type {Record<string, AbortController>} */
  const inflight = {};
  const credentials = options.credentials || "same-origin";

  return async (action) => {
    const params = (action && action.params) || {};
    const method = String(params.method || ("ajaxGet" === action.type ? "get" : "post")).toLowerCase();
    const headers = {
      ...(params.globalHeaders || {}),
      ...(params.headers || {}),
      Accept: params.accept || "application/json",
    };
    const id = params.id;
    const controller = "undefined" !== typeof AbortController ? new AbortController() : null;
    if (id) {
      if (inflight[id]) inflight[id].abort();
      if (controller) inflight[id] = controller;
    }

    let url = params.url;
    /** @type {RequestInit} */
    const init = { method: method.toUpperCase(), headers, credentials };
    if (controller) init.signal = controller.signal;
    if (BODY_METHODS[method]) {
      if (wantsJsonBody(params.query, params.isSendJson)) {
        headers["Content-Type"] = "application/json";
        init.body = JSON.stringify(params.query || {});
      } else {
        headers["Content-Type"] = "application/x-www-form-urlencoded";
        init.body = toSearch(params.query).toString();
      }
    } else {
      url = withQuery(url, params.query);
    }

    const doFetch = options.fetch || fetch;
    try {
      const res = await doFetch(url, init);
      const text = await res.text();
      /** @type {Record<string, string>} */
      const headerMap = {};
      if (res.headers && res.headers.forEach) {
        res.headers.forEach((value, key) => {
          headerMap[key] = value;
        });
      }
      return {
        text,
        response: {
          ok: !!res.ok,
          status: res.status,
          statusText: res.statusText,
          url: res.url,
          redirected: !!res.redirected,
          headers: headerMap,
        },
      };
    } catch (error) {
      if (controller && controller.signal.aborted) return null;
      return {
        text: "",
        response: {
          ok: false,
          status: 0,
          error: String((error && /** @type any */ (error).message) || error),
        },
      };
    } finally {
      if (id && inflight[id] === controller) delete inflight[id];
    }
  };
};

const fetchTransport = createFetchTransport();

export default fetchTransport;

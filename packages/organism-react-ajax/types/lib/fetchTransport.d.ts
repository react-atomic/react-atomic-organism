export type TransportResult = {
    text: string;
    response: {
        ok: boolean;
        status: number;
        statusText?: string;
        url?: string;
        redirected?: boolean;
        headers?: Record<string, string>;
        error?: string;
    };
};
export type Transport = (action: {
    type: string;
    params: Record<string, any>;
}) => Promise<TransportResult | null>;
/**
 * @param {string} url
 * @param {Record<string, any>|undefined} query
 * @returns {string}
 */
export declare const withQuery: (url: string, query: Record<string, any> | undefined) => string;
/**
 * @param {object} [options]
 * @param {typeof fetch} [options.fetch] fetch implementation (defaults to the global one at call time)
 * @param {RequestCredentials} [options.credentials]
 * @returns {Transport}
 */
export declare const createFetchTransport: (options?: {
    fetch?: typeof fetch;
    credentials?: RequestCredentials;
}) => Transport;
declare const fetchTransport: Transport;
export default fetchTransport;

export type DlogOptions = {
    /**
     * Logger name shown in console prefix (default "DLOG").
     */
    name?: string;
    /**
     * One of trace|debug|info|warn|error|silent (default "info").
     */
    level?: keyof typeof dlog.prototype.level_map;
    /**
     * CSS font-size for console output (default 14).
     */
    size?: number;
};
export type DlogLevelMap = {
    [level: string]: number;
};
/**
 * Console logger with levels, colors and table output.
 * Callable both as `new dlog(opts)` and `dlog(opts)`.
 *
 * @typedef {object} DlogOptions
 * @property {string} [name] Logger name shown in console prefix (default "DLOG").
 * @property {keyof typeof dlog.prototype.level_map} [level] One of trace|debug|info|warn|error|silent (default "info").
 * @property {number} [size] CSS font-size for console output (default 14).
 *
 * @typedef {{[level: string]: number}} DlogLevelMap
 *
 * @param {DlogOptions} [opts]
 * @this {{name: string, level: string, level_no: number, size: number, setName: Function, setLevel: Function, setSize: Function}}
 * @returns {dlog} New dlog instance (also when called without `new`).
 */
declare function dlog(this: {
    name: string;
    level: string;
    level_no: number;
    size: number;
    setName: Function;
    setLevel: Function;
    setSize: Function;
}, opts?: DlogOptions): dlog;
export default dlog;

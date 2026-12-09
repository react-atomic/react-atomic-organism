// dlog 0.1.1
// http://ddo.github.io/dlog
// (c) 2014 Ddo <http://ddo.me>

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
function dlog(opts) {
  if (!(this instanceof dlog)) {
    return new dlog(opts);
  }

  opts = opts || {};

  //default name = DLOG
  this.setName(opts.name);

  //default level = info
  this.setLevel(opts.level);

  //default font-size = 14
  this.setSize(opts.size);
}

/**
 * Set the logger name shown in the console prefix.
 * @param {string} [name]
 * @returns {string}
 */
dlog.prototype.setName = function (name) {
  this.name = name || "DLOG";
  return this.name;
};

/**
 * Set the minimum level to log. Unknown levels fall back to "info".
 * @param {string} [level]
 * @returns {string}
 */
dlog.prototype.setLevel = function (level) {
  this.level = level ? (this.level_map[level] ? level : "info") : "info";
  this.level_no = this.level_map[this.level];
  return this.level;
};

/**
 * Set the CSS font-size of the console output.
 * @param {number} [size]
 * @returns {number}
 */
dlog.prototype.setSize = function (size) {
  this.size = size ? size : 14;
  return this.size;
};

/**
 * @type {DlogLevelMap}
 */
dlog.prototype.level_map = {
  trace: 1,
  debug: 2,
  info: 3,
  warn: 4,
  error: 5,
  silent: 6,
};

/**
 * @type {Record<string, string>}
 */
dlog.prototype.color_map = {
  name: "cyan",
  trace: "black",
  debug: "green",
  info: "blue",
  warn: "orange",
  error: "red",
};

/**
 * Build the CSS style string for a console prefix segment.
 * @param {string} [level]
 * @returns {string}
 */
dlog.prototype.getCSS = function (level) {
  if (!this.color_map[level]) {
    level = "info";
  }
  return level
    ? "font-size: " + this.size + "px;color: " + this.color_map[level]
    : "font-size: " + this.size + "px";
};

/**
 * Log `data` if `level` passes the configured minimum level.
 * @param {string} level
 * @param {any[]} data
 * @returns {void}
 */
dlog.prototype.log = function (level, data) {
  if (level === "silent") {
    return;
  }
  if (this.level_map[level] >= this.level_no) {
    this.show(level, data);
  }
};

/**
 * Write `data` to the console (table output for array-of-objects data).
 * @param {string} level
 * @param {any[]} data
 * @returns {void}
 */
dlog.prototype.show = function (level, data) {
  const keys = function (o) {
    o = o || {};
    return Object.keys(o);
  };
  const isDataSet = function (a) {
    const arrKey = keys(a);
    for (let i = 0, j = arrKey.length; i < j; i++) {
      const key = arrKey[i];
      if (!key || isNaN(key)) {
        return false;
      }
      if ("string" === typeof a[key] || !keys(a[key]).length) {
        return false;
      }
    }
    return true;
  };
  const jsonParse = function (s) {
    if ("string" === typeof s) {
      try {
        return JSON.parse(s, function (k, v) {
          if (v && typeof v === "object") {
            const nextObj = Object.create(null);
            keys(v).forEach(function (k) {
              nextObj[k] = v[k];
            });
            return nextObj;
          }
          return v;
        });
      } catch (e) {
        return s;
      }
    } else {
      return s;
    }
  };
  console.info(
    "%c [%s] %c %s %c %s:",
    this.getCSS(),
    new Date().toJSON(),
    this.getCSS("name"),
    this.name,
    this.getCSS(level),
    level.toUpperCase()
  );
  if (!console[level]) {
    level = "info";
  }
  if (level === "trace") {
    level = "debug"; // tricky for hidden trace in browser console.
  } else if (level === "debug") {
    level = "log"; // avoid message hidden when chrome verbose not checked.
  }
  data[0] = jsonParse(data[0]);
  if (isDataSet(data[0])) {
    console.table(data[0]);
  } else {
    console[level].apply(console, data);
  }
};

/**
 * Log at "trace" level.
 * @param {...any} args
 * @returns {void}
 */
dlog.prototype.trace = function () {
  this.log("trace", arguments);
};

/**
 * Log at "debug" level.
 * @param {...any} args
 * @returns {void}
 */
dlog.prototype.debug = function () {
  this.log("debug", arguments);
};

/**
 * Log at "info" level.
 * @param {...any} args
 * @returns {void}
 */
dlog.prototype.info = function () {
  this.log("info", arguments);
};

/**
 * Log at "warn" level.
 * @param {...any} args
 * @returns {void}
 */
dlog.prototype.warn = function () {
  this.log("warn", arguments);
};

/**
 * Log at "error" level.
 * @param {...any} args
 * @returns {void}
 */
dlog.prototype.error = function () {
  this.log("error", arguments);
};

export default dlog;

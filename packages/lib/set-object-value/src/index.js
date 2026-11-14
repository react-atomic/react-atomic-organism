// @ts-check

/**
 * Check whether the given path contains a prototype-polluting key.
 *
 * @param {readonly (string | number)[]} arrPath - The path segments to inspect.
 * @returns {boolean} `true` when the path contains `__proto__`, `constructor`, or `prototype`.
 */
const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const isPrototypePolluted = (arrPath) => {
  return arrPath.some((key) => DANGEROUS_KEYS.has(String(key)));
};

/**
 * Set (or replace) a nested value on `obj` following `arrPath`.
 *
 * Intermediate objects are created as needed using `Object.create(null)`
 * (null-prototype objects) to avoid prototype pollution.
 *
 * @template {object} T
 * @param {T} obj - The target object to mutate.
 * @param {readonly (string | number)[]} arrPath - Path segments leading to the value to set.
 * @param {any} val - The value to assign (or append when `isAppend` is true).
 * @param {boolean} [isAppend=false] - When true, append `val` to an existing array
 *   (or wrap the existing value into an array) instead of overwriting.
 * @param {boolean} [unSafe=false] - When true, skip the prototype-pollution guard.
 * @returns {void}
 * @example
 * const obj = {};
 * replaceValue(obj, ["a", "b"], "c");
 * // obj => { a: { b: "c" } }
 * @throws {Error} Throws when the path contains a prototype-polluting key and
 *   `unSafe` is not enabled, or when `arrPath` is empty.
 * @throws {TypeError} Throws when `obj` is not an object, `arrPath` is not an
 *   array, or an intermediate path segment is not an object.
 */
const replaceValue = (obj, arrPath, val, isAppend, unSafe) => {
  if (obj == null || typeof obj !== "object") {
    throw new TypeError("Target must be an object.");
  }
  if (!Array.isArray(arrPath)) {
    throw new TypeError("Path must be an array.");
  }
  if (arrPath.length === 0) {
    throw new Error("Path must not be empty.");
  }
  if (!unSafe && isPrototypePolluted(arrPath)) {
    throw new Error("Contain un-safe key.");
  }
  const last = /** @type {string | number} */ (arrPath[arrPath.length - 1]);
  const parents = arrPath.slice(0, -1);
  /** @type {any} */
  let linkObj = obj;
  parents.forEach((k) => {
    if (linkObj[k] != null && typeof linkObj[k] !== "object") {
      throw new TypeError(`Cannot set property along path: "${k}" is not an object.`);
    }
    linkObj[k] = linkObj[k] ?? Object.create(null);
    linkObj = linkObj[k];
  });
  if (isAppend && (!linkObj[last] || !linkObj[last].push)) {
    if (!linkObj[last]) {
      linkObj[last] = [val];
    } else {
      linkObj[last] = [linkObj[last], val];
    }
  } else if (isAppend && linkObj[last].push) {
    linkObj[last].push(val);
  } else {
    linkObj[last] = val;
  }
};

/**
 * Unsafe variant of {@link replaceValue} that bypasses the prototype-pollution guard.
 *
 * Use only when the path is trusted or the target is a null-prototype object.
 *
 * @template {object} T
 * @param {T} obj - The target object to mutate.
 * @param {readonly (string | number)[]} arrPath - Path segments leading to the value to set.
 * @param {any} val - The value to assign (or append when `isAppend` is true).
 * @param {boolean} [isAppend=false] - When true, append `val` to an existing array.
 * @returns {void}
 */
const unsafeSet = (obj, arrPath, val, isAppend) =>
  replaceValue(obj, arrPath, val, isAppend, true);

export default replaceValue;
export { unsafeSet };

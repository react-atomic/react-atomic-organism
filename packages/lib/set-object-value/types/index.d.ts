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
declare const replaceValue: <T extends object>(obj: T, arrPath: readonly (string | number)[], val: any, isAppend?: boolean, unSafe?: boolean) => void;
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
declare const unsafeSet: <T extends object>(obj: T, arrPath: readonly (string | number)[], val: any, isAppend?: boolean) => void;
export default replaceValue;
export { unsafeSet };

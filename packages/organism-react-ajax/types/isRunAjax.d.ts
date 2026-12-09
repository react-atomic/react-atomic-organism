export type IsRunAjaxProps = {
    ajax?: boolean;
};
/**
 * Resolve whether a component should run ajax: the per-component `ajax` prop
 * wins; otherwise fall back to the store-wide `ajax` state set by AjaxPage.
 *
 * @typedef {object} IsRunAjaxProps
 * @property {boolean} [ajax]
 *
 * @param {IsRunAjaxProps} props
 * @returns {boolean|undefined}
 */
declare const isRunAjax: (props: IsRunAjaxProps) => boolean | undefined;
export default isRunAjax;

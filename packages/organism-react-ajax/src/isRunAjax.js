import ajaxStore from "./stores/ajaxStore";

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
const isRunAjax = (props) => {
  if (props.ajax) {
    return props.ajax;
  }
  const state = ajaxStore.getState();
  return state.get("ajax");
};

export default isRunAjax;

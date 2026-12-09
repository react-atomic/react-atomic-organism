import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
  useEffect,
  useState,
} from "react";
import callfunc from "call-func";
import build from "reshow-build";

import ajaxStore, {
  ajaxDispatch,
  getRawUrl,
  hasUrl,
} from "../../stores/ajaxStore";
import isRunAjax from "../../isRunAjax";
import isPlainClick from "../../lib/isPlainClick";

/**
 * @typedef {import("reshow-build").Component} Component
 */

/**
 * Props for {@link AjaxLink}.
 *
 * @typedef {object} AjaxLinkProps
 * @property {Component} [component] Element to render (default "a").
 * @property {string} [href] Target URL, wins over `path`.
 * @property {string} [path] Route path appended to the store baseUrl.
 * @property {boolean} [updateUrl] Push the URL into history (default true).
 * @property {boolean} [disableRandom] Disable random cache-busting param.
 * @property {boolean} [ajax] Force ajax on/off for this link; defaults to store state.
 * @property {string} [target] Standard anchor target; "_blank" keeps native behaviour.
 * @property {function} [callback] Success callback (json, text, response).
 * @property {function} [errorCallback] Error callback.
 * @property {boolean} [scrollBack] Scroll to top after navigation.
 * @property {function} [onClick] Click handler; return false to cancel navigation.
 * @property {(function|boolean)} [onTouchStart] Touch-start handler; `true` pre-warms the request.
 */

/**
 * Resolve the link href from `href` or `path` + store baseUrl.
 * @param {{href?: string, path?: string}} props
 * @returns {string|null}
 */
const getHref = ({ href, path }) => {
  if (hasUrl(href)) {
    return href;
  }
  if (path) {
    const baseUrl = ajaxStore.getState().get("baseUrl");
    return baseUrl ? getRawUrl({ path, baseUrl }) : "#";
  } else {
    return null;
  }
};

const useAjaxLink = (props) => {
  const {
    updateUrl = true,
    disableRandom = false,
    component = "a",
    href: propsHref = "#",
    ajax,
    target,
    callback,
    errorCallback,
    scrollBack,
    path,
    onClick,
    onTouchStart,
    ...rest
  } = props;

  const isAlreadyTouchStart = useRef(false);
  const [href, setHref] = useState(propsHref);
  useEffect(() => {
    const nextHref = getHref({ href: propsHref, path });
    if (hasUrl(href) && !hasUrl(nextHref)) {
      return;
    } else {
      setHref(nextHref);
    }
  }, [propsHref, path]);

  const go = useCallback(
    (url) => {
      url = url || getRawUrl({ path, url: href });
      ajaxDispatch("ajaxGet", {
        disableAjax: !isRunAjax({ ajax }),
        url,
        updateUrl,
        disableRandom,
        callback,
        errorCallback,
        scrollBack,
      });
    },
    [href, callback, errorCallback, updateUrl, disableRandom, ajax]
  );

  const handleClick = useCallback(
    (callback) => (type) => (e) => {
      if ("click" === type && !isPlainClick(e, e.currentTarget)) {
        // Cmd/Ctrl/Shift/middle click, other targets, downloads: let the
        // browser open the link natively (new tab/window, save).
        isAlreadyTouchStart.current = false;
        callfunc(callback, [e]);
        return;
      }
      let thisHref = href;
      if (!hasUrl(thisHref)) {
        /**
         * should pass empty url to getRawUrl for this case
         * getRawUrl will tyr get url with baseUrl
         */
        const toBaseUrl = getRawUrl({ path });
        if (toBaseUrl) {
          thisHref = toBaseUrl;
          e.currentTarget.href = thisHref;
        }
      }
      if ("_blank" !== target) {
        e.preventDefault();
      }
      if ("touchStart" === type) {
        isAlreadyTouchStart.current = true;
      } else {
        if (isAlreadyTouchStart.current) {
          isAlreadyTouchStart.current = false;
          return;
        }
      }
      const isContinue = callfunc(callback, [e]);
      if ("_blank" !== target && false !== isContinue) {
        /**
         *  Must use e.currentTarget.href here
         *  becaue it maybe change with callback
         */
        go(e.currentTarget.href);
        setHref(e.currentTarget.href);
      }
    },
    [target, href]
  );

  const expose = { go };

  return {
    expose,
    component,
    rest,
    target,
    href,
    path,
    onTouchStart:
      true === onTouchStart
        ? handleClick(onTouchStart)("touchStart")
        : onTouchStart,
    onClick: handleClick(onClick)("click"),
  };
};

/**
 * An anchor (or any component) that routes clicks through the ajax store
 * instead of full page navigation. Cmd/Ctrl/Shift/middle clicks, "_blank"
 * targets and download links keep native browser behaviour.
 *
 * @type {React.ForwardRefExoticComponent<React.PropsWithoutRef<AjaxLinkProps> & React.RefAttributes<any>>}
 */
const AjaxLink = forwardRef((props, ref) => {
  const { expose, component, rest, target, href, path, onTouchStart, onClick } =
    useAjaxLink(props);

  useImperativeHandle(ref, () => expose, []);

  return build(component)({
    ...rest,
    ref,
    target,
    href,
    "data-path": path,
    onTouchStart,
    onClick,
  });
});

AjaxLink.displayName = "AjaxLink";

export default AjaxLink;

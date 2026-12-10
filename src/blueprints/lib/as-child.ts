import { createElement, isValidElement, type ReactElement, type ReactNode } from "react";

/**
 * Origin's components follow the Radix `asChild` convention; our Base UI based
 * primitives use `render`. This turns one into the other: the child element
 * becomes the rendered element and its own children become the content.
 */
export function splitAsChild(asChild: boolean | undefined, children: ReactNode) {
  if (asChild && isValidElement(children)) {
    const element = children as ReactElement<{ children?: ReactNode }>;
    // The child's own children travel separately as `children`. Left on the
    // render element they would replace the button face and label layers.
    const { children: _own, ...ownProps } = element.props;
    return {
      render: createElement(element.type, { ...ownProps, key: element.key }),
      children: element.props.children,
      /**
       * True when the child is a plain non-button element (`<a>`, `<div>`…), so Base UI
       * must not treat it as a native button. A component child (e.g. `<Button>`) is
       * assumed to render a `<button>`.
       */
      nonNative: typeof element.type === "string" && element.type !== "button",
    };
  }
  return { render: undefined, children, nonNative: false };
}

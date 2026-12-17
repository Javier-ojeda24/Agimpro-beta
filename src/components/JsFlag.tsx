"use client";

import { useLayoutEffect } from "react";

/**
 * Keeps `html.js` set after hydration.
 *
 * An inline script in the layout sets the class before the first paint, so animation start states
 * never hide content for visitors without JavaScript. But some hosts (Netlify injects an HTML comment
 * plus a whitespace node inside <head>) change the served HTML, React then cannot hydrate the document
 * and renders it again on the client, which drops classes added by scripts. This layout effect puts
 * the class back in the same frame, before the browser paints, so the intro still plays.
 */
export default function JsFlag() {
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, []);
  return null;
}

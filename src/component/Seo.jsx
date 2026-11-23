import { useEffect } from "react";

/**
 * Client-side head updates for SPA navigation. The static HTML for every
 * route is pre-rendered at build time (scripts/prerender.mjs) with the same
 * values, so crawlers see them without JavaScript; this keeps the tab title
 * and meta tags in sync when the user navigates inside the app.
 */
export default function Seo({ title, description, canonical }) {
  useEffect(() => {
    if (title) document.title = title;
    const set = (selector, attr, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) return;
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", canonical);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", description);
    set('link[rel="canonical"]', "href", canonical);
  }, [title, description, canonical]);
  return null;
}

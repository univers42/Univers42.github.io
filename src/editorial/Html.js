import React, { useEffect, useRef } from 'react';
import { useHistory } from '@docusaurus/router';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

// Shows HTML made by our engine. Its links behave like Docusaurus links: no full page load, and a broken one stops the build.
export default function Html({ as: Tag = 'div', html, ...rest }) {
  const ref = useRef(null), history = useHistory(), check = useBrokenLinks();
  for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) check.collectAnchor(id);
  for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]*)"/g)) if (/^\/(?!\/|assets\/)|^\.\.?\//.test(href) && !/^\/(#|$)/.test(href)) check.collectLink(href);
  useEffect(() => { const el = ref.current; window.u42wire?.(el); window.u42blocks?.(el); return () => window.u42leave?.(el); }, [html]);
  const go = e => {
    const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
    if (!/^\/(stories|projects|guides|write|people|issues|logbook)\//.test(a.pathname) || (a.pathname === location.pathname && a.hash)) return;
    e.preventDefault(); history.push(a.pathname + a.search + a.hash);
  };
  return <Tag ref={ref} onClick={go} {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}

import { useEffect } from 'react';
import { site } from '../config/site';

/** Sets the document title and meta description for the current page. */
export default function usePageMeta(title, description = site.description) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', document.title);
  }, [title, description]);
}

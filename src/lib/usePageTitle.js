import { useEffect } from 'react';
import { site } from './content';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.title}` : site.title;
  }, [title]);
}

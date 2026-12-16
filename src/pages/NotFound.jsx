import { site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle(site.not_found_title);

  return (
    <header className="page-head">
      <h1 className="page-head__title">{site.not_found_title}</h1>
      <p className="page-head__intro">{site.not_found_text}</p>
      <p>
        <a href="#/">{site.nav_home}</a>
      </p>
    </header>
  );
}

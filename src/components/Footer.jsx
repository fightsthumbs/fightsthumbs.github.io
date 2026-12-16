import { site } from '../lib/content';
import { toggleTheme } from '../lib/theme';

export default function Footer() {
  return (
    <footer className="footer">
      {site.footer && <p>{site.footer}</p>}
      <p>
        © {new Date().getFullYear()} {site.author}
      </p>
      <p>
        {site.colophon}{' '}
        <button type="button" className="linklike" onClick={toggleTheme}>
          {site.theme_toggle}
        </button>
      </p>
    </footer>
  );
}

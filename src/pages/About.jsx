import { about, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';
import Markdown from '../components/Markdown';

export default function About() {
  const { data, body } = about;
  const title = data.title || site.nav_about;
  usePageTitle(title);

  return (
    <article className="article">
      <header className="article__head">
        <h1 className="article__title">{title}</h1>
        {data.subtitle && <p className="article__deck">{data.subtitle}</p>}
      </header>

      {data.photo && (
        <figure className="portrait">
          <img src={data.photo} alt={data.photo_alt || ''} />
        </figure>
      )}

      <Markdown className="prose prose--dropcap">{body}</Markdown>
    </article>
  );
}

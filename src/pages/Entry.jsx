import { entries, formatDate, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';
import Markdown from '../components/Markdown';
import NotFound from './NotFound';

export default function Entry({ slug }) {
  const i = entries.findIndex((e) => e.slug === slug);
  const entry = entries[i];
  usePageTitle(entry?.title);

  if (!entry) return <NotFound />;

  const newer = entries[i - 1];
  const older = entries[i + 1];
  const author = entry.author || site.author;

  return (
    <article className="article">
      <header className="article__head">
        <h1 className="article__title">{entry.title}</h1>
        {entry.hasExcerpt && <p className="article__deck">{entry.excerpt}</p>}
        <p className="byline">
          {author && (
            <span>
              {site.by} {author}
            </span>
          )}
          <time dateTime={entry.date}>{formatDate(entry.date, 'long')}</time>
          <span>
            {entry.minutes} {site.min_read}
          </span>
          {entry.tags.length > 0 && <span>{entry.tags.join(', ')}</span>}
        </p>
      </header>

      <Markdown className="prose prose--dropcap">{entry.body}</Markdown>

      <div className="ornament" aria-hidden="true">
        <span />
      </div>

      {(older || newer) && (
        <nav className="pager" aria-label={site.nav_writings}>
          {older && (
            <a className="pager__older" href={`#/escritos/${older.slug}`}>
              <span className="pager__label">{site.older}</span>
              <span className="pager__title">{older.title}</span>
            </a>
          )}
          {newer && (
            <a className="pager__newer" href={`#/escritos/${newer.slug}`}>
              <span className="pager__label">{site.newer}</span>
              <span className="pager__title">{newer.title}</span>
            </a>
          )}
        </nav>
      )}

      <p className="back">
        <a href="#/escritos">{site.back}</a>
      </p>
    </article>
  );
}

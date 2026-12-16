import { Fragment, useMemo, useState } from 'react';
import { lexicon, letterOf, normalize, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';
import Markdown from '../components/Markdown';

export default function Lexicon() {
  usePageTitle(site.nav_lexicon);
  const [query, setQuery] = useState('');

  const words = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return lexicon.words;
    return lexicon.words.filter(
      (w) => normalize(w.word).includes(q) || normalize(w.definition).includes(q),
    );
  }, [query]);

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">{site.nav_lexicon}</h1>
        {lexicon.intro && <p className="page-head__intro">{lexicon.intro}</p>}
      </header>

      <div className="lexicon__tools">
        <label className="sr-only" htmlFor="lexicon-search">
          {site.search_label}
        </label>
        <input
          id="lexicon-search"
          className="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={site.search_placeholder}
          autoComplete="off"
        />
        <p className="lexicon__count" aria-live="polite">
          {words.length === 0 ? site.no_results : `${words.length} ${site.words_collected}`}
        </p>
      </div>

      <div className="lexicon__list">
        {words.map((w, i) => (
          <Fragment key={w.word}>
            {(i === 0 || letterOf(w.word) !== letterOf(words[i - 1].word)) && (
              <h2 className="letter">{letterOf(w.word)}</h2>
            )}
            <article className="word">
              <h3 className="word__term">{w.word}</h3>
              {w.meta && <span className="word__meta">{w.meta}</span>}
              <Markdown className="word__def">{w.definition}</Markdown>
            </article>
          </Fragment>
        ))}
      </div>
    </>
  );
}

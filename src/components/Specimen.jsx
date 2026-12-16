import { lexicon, site } from '../lib/content';
import Markdown from './Markdown';

// Una palabra distinta cada día, elegida de forma determinista a partir de la fecha.
function indexForToday(total) {
  const d = new Date();
  return (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % total;
}

export default function Specimen() {
  const { words } = lexicon;
  if (words.length === 0) return null;
  const w = words[indexForToday(words.length)];

  return (
    <section className="specimen" aria-labelledby="specimen-word">
      <p className="specimen__label">{site.word_of_day}</p>
      <h2 id="specimen-word" className="specimen__word" style={{ '--len': w.word.length }}>
        {w.word}
      </h2>
      {w.meta && <p className="specimen__meta">{w.meta}</p>}
      <Markdown className="specimen__def">{w.definition}</Markdown>
      <a className="specimen__link" href="#/lexico">
        {site.see_lexicon}
      </a>
    </section>
  );
}

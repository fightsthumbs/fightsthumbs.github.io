import { formatDate } from '../lib/content';

export default function EntryIndex({ items, featureFirst = false, dateStyle = 'short' }) {
  return (
    <ol className="entries">
      {items.map((e, i) => (
        <li key={e.slug} className={featureFirst && i === 0 ? 'entry entry--lead' : 'entry'}>
          <time className="entry__date" dateTime={e.date}>
            {formatDate(e.date, dateStyle)}
          </time>
          <div>
            <h3 className="entry__title">
              <a href={`#/escritos/${e.slug}`}>{e.title}</a>
            </h3>
            {e.excerpt && <p className="entry__excerpt">{e.excerpt}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

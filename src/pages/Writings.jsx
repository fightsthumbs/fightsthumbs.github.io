import { entries, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';
import EntryIndex from '../components/EntryIndex';

export default function Writings() {
  usePageTitle(site.nav_writings);

  // Agrupa por año, del más reciente al más antiguo.
  const byYear = entries.reduce((acc, e) => {
    const year = e.date.slice(0, 4) || '—';
    (acc[year] ||= []).push(e);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort().reverse();

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">{site.nav_writings}</h1>
        {site.writings_intro && <p className="page-head__intro">{site.writings_intro}</p>}
      </header>

      <div className="index">
        {years.map((year) => (
          <section key={year} aria-label={year}>
            <h2 className="year">{year}</h2>
            <EntryIndex items={byYear[year]} />
          </section>
        ))}
      </div>
    </>
  );
}

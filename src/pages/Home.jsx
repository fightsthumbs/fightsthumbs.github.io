import { entries, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';
import Specimen from '../components/Specimen';
import EntryIndex from '../components/EntryIndex';

export default function Home() {
  usePageTitle('');
  const recent = entries.slice(0, 4);

  return (
    <>
      <Specimen />
      {recent.length > 0 && (
        <section className="index" aria-label={site.nav_writings}>
          <EntryIndex items={recent} featureFirst dateStyle="shortYear" />
          <p className="index__more">
            <a href="#/escritos">{site.more_writings}</a>
          </p>
        </section>
      )}
    </>
  );
}

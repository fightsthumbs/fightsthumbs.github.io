import { site, todayLong } from '../lib/content';

const SECTIONS = [
  { key: '', href: '#/', label: () => site.nav_home },
  { key: 'escritos', href: '#/escritos', label: () => site.nav_writings },
  { key: 'lexico', href: '#/lexico', label: () => site.nav_lexicon },
  { key: 'demo-reel', href: '#/demo-reel', label: () => site.nav_demo_reel },
  { key: 'enlaces', href: '#/enlaces', label: () => site.nav_links },
  { key: 'cv', href: '#/cv', label: () => site.nav_cv },
  { key: 'acerca', href: '#/acerca', label: () => site.nav_about },
];

export default function Masthead({ section }) {
  const Title = section === '' ? 'h1' : 'p';
  const today = new Date().toLocaleDateString('sv-SE'); // AAAA-MM-DD en hora local

  return (
    <header className="masthead">
      <div className="masthead__strip">
        <span>{site.edition}</span>
        <span>{site.place}</span>
        <time dateTime={today}>{todayLong()}</time>
      </div>

      <Title className="masthead__title">
        <a href="#/">{site.title}</a>
      </Title>
      {site.tagline && <p className="masthead__tagline">{site.tagline}</p>}

      <nav className="nav" aria-label={site.nav_label}>
        {SECTIONS.map((s) => (
          <a key={s.key} href={s.href} aria-current={section === s.key ? 'page' : undefined}>
            {s.label()}
          </a>
        ))}
      </nav>
    </header>
  );
}

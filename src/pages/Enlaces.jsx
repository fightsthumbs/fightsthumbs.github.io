import { site, formatDate } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';

const EXTERNAL_LINKS = [
  {
    title: 'Atril Practice',
    description: 'Práctica interactiva de lectura a primera vista para músicos',
    url: '/misc/atril_practice.html',
  },
  {
    title: 'Laboratorio de Filtros',
    description: 'Espacio de experimentación con filtros ideales con componentes pasivos en serie',
    url: '/misc/lab_filtros.html',
  },
  {
    title: 'Espectro visible',
    description: 'Un slider para visualizar a qué color corresponde cada longitud de onda del espectro visible',
    url: '/misc/visible_spectrum.html',
  },
];

export default function Enlaces() {
  usePageTitle(site.nav_links || 'Enlaces');

  return (
    <section className="enlaces" aria-label={site.nav_links || 'Enlaces'}>
      <header className="enlaces__header">
        <h1>{site.nav_links || 'Enlaces'}</h1>
        {site.enlaces_intro && <p className="enlaces__intro">{site.enlaces_intro}</p>}
      </header>

      <nav className="enlaces__grid" aria-label={site.nav_links || 'Enlaces'}>
        {EXTERNAL_LINKS.map((link) => (
          <a
            key={link.title}
            href={link.url}
            className="enlace-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="enlace-card__content">
              <span className="enlace-card__title">{link.title}</span>
              <span className="enlace-card__description">{link.description}</span>
            </div>
            <span className="enlace-card__arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
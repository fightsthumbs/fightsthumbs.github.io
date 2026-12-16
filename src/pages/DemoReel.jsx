import { projects, site } from '../lib/content';
import { usePageTitle } from '../lib/usePageTitle';

export default function DemoReel() {
  usePageTitle('Demo Reel');

  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">Demo Reel</h1>
        <p className="page-head__intro">
          Selección de proyectos audiovisuales. Los marcados como <strong>destacados</strong> aparecen primero.
        </p>
      </header>

      {(featured.length > 0 || rest.length > 0) && (
        <div className="demo-grid">
          {featured.length > 0 && (
            <section className="demo-section" aria-labelledby="featured-heading">
              <h2 id="featured-heading" className="demo-section__title">Destacados</h2>
              <div className="demo-grid__list" role="list">
                {featured.map((project) => (
                  <article key={project.id} className="demo-card" role="listitem">
                    <div className="demo-card__video">
                      {project.video_url && (
                        <iframe
                          src={project.video_url}
                          title={project.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="demo-card__meta">
                      <h3 className="demo-card__title">{project.title}</h3>
                      {project.description && <p className="demo-card__desc">{project.description}</p>}
                      {project.tags.length > 0 && (
                        <ul className="demo-card__tags" aria-label="Etiquetas">
                          {project.tags.map((tag, i) => (
                            <li key={i} className="demo-tag">{tag}</li>
                          ))}
                        </ul>
                      )}
                      {project.date && (
                        <time className="demo-card__date" dateTime={project.date}>
                          {new Date(project.date).getFullYear()}
                        </time>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="demo-section" aria-labelledby="other-heading">
              <h2 id="other-heading" className="demo-section__title">Otros proyectos</h2>
              <div className="demo-grid__list" role="list">
                {rest.map((project) => (
                  <article key={project.id} className="demo-card" role="listitem">
                    <div className="demo-card__video">
                      {project.video_url && (
                        <iframe
                          src={project.video_url}
                          title={project.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="demo-card__meta">
                      <h3 className="demo-card__title">{project.title}</h3>
                      {project.description && <p className="demo-card__desc">{project.description}</p>}
                      {project.tags.length > 0 && (
                        <ul className="demo-card__tags" aria-label="Etiquetas">
                          {project.tags.map((tag, i) => (
                            <li key={i} className="demo-tag">{tag}</li>
                          ))}
                        </ul>
                      )}
                      {project.date && (
                        <time className="demo-card__date" dateTime={project.date}>
                          {new Date(project.date).getFullYear()}
                        </time>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {projects.length === 0 && (
        <div className="demo-empty">
          <p>No hay proyectos aún. Añade archivos .md en <code>content/projects/</code>.</p>
        </div>
      )}
    </>
  );
}
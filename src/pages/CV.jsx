import { cv } from '../lib/content';

function SkillDots({ filled, total = 5 }) {
  return (
    <span className="cv__skill-dots" aria-hidden="true">
      {[...Array(total)].map((_, i) => (
        <span key={i} className={`cv__dot${i < filled ? '' : ' cv__dot--empty'}`} />
      ))}
    </span>
  );
}

function SkillCategory({ category }) {
  return (
    <div className="cv__skill-category">
      <h3>{category.name}</h3>
      <ul className="cv__skills-list">
        {category.skills.map((skill, i) => (
          <li key={i} className="cv__skill-item">
            <span className="cv__skill-name">{skill.name}</span>
            <SkillDots filled={skill.filled} total={skill.total} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function LanguageItem({ language }) {
  return (
    <li className="cv__language-item">
      <span>{language.name}</span>
      <span>{language.level}</span>
    </li>
  );
}

function ExperienceItem({ exp }) {
  return (
    <li className="cv__experience-item">
      <h3>{exp.role}</h3>
      {exp.date && <p className="cv__experience-date">{exp.date}{exp.company && ` · ${exp.company}`}</p>}
      {exp.bullets.length > 0 && (
        <ul className="cv__bullets">
          {exp.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

function EducationItem({ edu }) {
  return (
    <li className="cv__education-item">
      <h3>{edu.degree}</h3>
      {edu.school && <p className="cv__education-school">{edu.school}</p>}
      {edu.details && <p className="cv__education-details">{edu.details}</p>}
    </li>
  );
}

export default function CV() {
  return (
    <article className="cv">
      <header className="cv__header">
        <h1 className="cv__name">{cv.name}</h1>
        <p className="cv__title">{cv.title}</p>
        <div className="cv__contact">
          {cv.location && <span>{cv.location}</span>}
          {cv.email && <a href={`mailto:${cv.email}`}>{cv.email}</a>}
          {cv.phone && <span>{cv.phone}</span>}
          {cv.github && <a href={cv.github} target="_blank" rel="noopener">GitHub</a>}
        </div>
      </header>

      {cv.profile && (
        <section className="cv__section">
          <h2>Perfil Profesional</h2>
          <div className="cv__prose">{cv.profile}</div>
        </section>
      )}

      {cv.experience.length > 0 && (
        <section className="cv__section">
          <h2>Experiencia Profesional</h2>
          <ul className="cv__experience-list">
            {cv.experience.map((exp, i) => (
              <ExperienceItem key={i} exp={exp} />
            ))}
          </ul>
        </section>
      )}

      {cv.skills.length > 0 && (
        <section className="cv__section">
          <h2>Habilidades Técnicas</h2>
          <div className="cv__skills-grid">
            {cv.skills.map((category, i) => (
              <SkillCategory key={i} category={category} />
            ))}
          </div>
        </section>
      )}

      {cv.languages.length > 0 && (
        <section className="cv__section">
          <h2>Idiomas</h2>
          <ul className="cv__languages-list">
            {cv.languages.map((lang, i) => (
              <LanguageItem key={i} language={lang} />
            ))}
          </ul>
        </section>
      )}

      {cv.achievements && (
        <section className="cv__section">
          <h2>Logros Destacados</h2>
          <div className="cv__prose">{cv.achievements}</div>
        </section>
      )}

      {cv.education.length > 0 && (
        <section className="cv__section">
          <h2>Educación</h2>
          <ul className="cv__education-list">
            {cv.education.map((edu, i) => (
              <EducationItem key={i} edu={edu} />
            ))}
          </ul>
        </section>
      )}

      {cv.links && (
        <section className="cv__section">
          <h2>Enlaces</h2>
          <div className="cv__prose">{cv.links}</div>
        </section>
      )}
    </article>
  );
}
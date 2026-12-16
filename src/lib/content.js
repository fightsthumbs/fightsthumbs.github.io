/**
 * Carga y organiza todo el contenido que vive en /content (archivos .md).
 * No hace falta tocar este archivo para cambiar textos: edita los .md.
 */

const files = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/* ---------- Frontmatter mínimo (sin dependencias) ---------- */

function unquote(s) {
  return s.replace(/^(['"])(.*)\1$/, '$2');
}

function parseValue(v) {
  if (v.startsWith('[') && v.endsWith(']')) {
    return v
      .slice(1, -1)
      .split(',')
      .map((s) => unquote(s.trim()))
      .filter(Boolean);
  }
  if (v === 'true') return true;
  if (v === 'false') return false;
  return unquote(v);
}

export function parseFrontmatter(src = '') {
  const text = src.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text.trim() };

  const data = {};
  for (const line of m[1].split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = parseValue(line.slice(i + 1).trim());
  }
  return { data, body: m[2].trim() };
}

const read = (path) => files[path] ?? '';

/* ---------- Sitio: content/site.md ---------- */

const DEFAULTS = {
  title: 'El Cuaderno de Palabras',
  tagline: '',
  author: '',
  place: '',
  edition: '',
  lang: 'es',
  nav_home: 'Portada',
  nav_writings: 'Escritos',
  nav_lexicon: 'Léxico',
  nav_about: 'Acerca',
  nav_label: 'Secciones',
  skip: 'Saltar al contenido',
  word_of_day: 'La palabra de hoy',
  see_lexicon: 'Ver todo el léxico',
  more_writings: 'Todos los escritos',
  writings_intro: '',
  by: 'Por',
  min_read: 'min de lectura',
  older: 'Anterior',
  newer: 'Siguiente',
  back: 'Volver a los escritos',
  search_label: 'Buscar en el léxico',
  search_placeholder: 'Busca una palabra',
  words_collected: 'palabras recogidas',
  no_results: 'Ninguna palabra coincide con la búsqueda.',
  footer: '',
  colophon: '',
  theme_toggle: 'Cambiar de luz',
  not_found_title: 'Página extraviada',
  not_found_text: 'Esta página no figura en el índice.',
};

export const site = { ...DEFAULTS, ...parseFrontmatter(read('/content/site.md')).data };

/* ---------- Utilidades de texto ---------- */

function plain(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstParagraph(body) {
  const block = body
    .split(/\n\s*\n/)
    .find((b) => b.trim() && !/^\s*(#|>|[-*]\s|\d+\.\s|!\[|---)/.test(b));
  if (!block) return '';
  const text = plain(block);
  if (text.length <= 220) return text;
  return text.slice(0, 220).replace(/\s+\S*$/, '') + '…';
}

export const normalize = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const letterOf = (word) => {
  const c = normalize(word).trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
};

/* ---------- Escritos: content/entries/*.md ---------- */
/* Nombre de archivo recomendado: AAAA-MM-DD-titulo-corto.md */

export const entries = Object.entries(files)
  .filter(([path]) => path.startsWith('/content/entries/'))
  .map(([path, src]) => {
    const { data, body } = parseFrontmatter(src);
    const name = path.split('/').pop().replace(/\.md$/, '');
    const m = name.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
    const words = body.split(/\s+/).filter(Boolean).length;
    return {
      slug: data.slug || (m ? m[2] : name),
      title: data.title || name,
      date: data.date || (m ? m[1] : ''),
      author: data.author || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      draft: data.draft === true,
      hasExcerpt: Boolean(data.excerpt),
      excerpt: data.excerpt || firstParagraph(body),
      minutes: Math.max(1, Math.round(words / 200)),
      body,
    };
  })
  .filter((e) => !e.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

/* ---------- Léxico: content/lexicon.md ---------- */
/*
  Cada palabra es un encabezado "## palabra".
  Si la primera línea debajo va en cursiva (*f., español*), es la nota de procedencia.
  El resto es la definición (admite Markdown).
*/

function parseLexicon(src) {
  const { body } = parseFrontmatter(src);
  const [intro, ...chunks] = body.split(/^## +/m);
  const words = chunks
    .map((chunk) => {
      const [head, ...rest] = chunk.split('\n');
      const lines = rest.join('\n').trim().split('\n');
      let meta = '';
      if (lines[0] && /^[*_].*[*_]$/.test(lines[0].trim())) {
        meta = lines.shift().trim().replace(/^[*_]+|[*_]+$/g, '');
      }
      return { word: head.trim(), meta, definition: lines.join('\n').trim() };
    })
    .filter((w) => w.word)
    .sort((a, b) => a.word.localeCompare(b.word, site.lang));
  return { intro: intro.trim(), words };
}

export const lexicon = parseLexicon(read('/content/lexicon.md'));

/* ---------- Proyectos: content/projects/*.md ---------- */
/* Cada archivo es un proyecto con frontmatter: id, title, description, thumbnail, video_url, featured, date, tags */

export const projects = Object.entries(files)
  .filter(([path]) => path.startsWith('/content/projects/'))
  .map(([path, src]) => {
    const { data, body } = parseFrontmatter(src);
    const name = path.split('/').pop().replace(/\.md$/, '');
    return {
      id: data.id || name,
      title: data.title || name,
      description: data.description || '',
      thumbnail: data.thumbnail || '',
      video_url: data.video_url || '',
      featured: data.featured === true,
      date: data.date || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      body,
    };
  })
  .sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1) || (b.date || '').localeCompare(a.date || ''));

/* ---------- Acerca: content/about.md ---------- */

export const about = parseFrontmatter(read('/content/about.md'));

/* ---------- CV: content/cv.md ---------- */
/*
  Frontmatter: datos personales (name, title, location, email, phone, github)
  Cuerpo: secciones con encabezados ## y ###, listas, párrafos.
  Habilidades: líneas con "Nombre ⬤⬤⬤⬤◯" (puntos llenos/vacíos).
  Idiomas: líneas con "Idioma — Nivel".
*/

function parseSkills(lines) {
  const categories = [];
  let currentCategory = null;

  for (const line of lines) {
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      currentCategory = { name: h3Match[1].trim(), skills: [] };
      categories.push(currentCategory);
      continue;
    }

    const skillMatch = line.match(/^-\s+(.+?)\s+([⬤◯]+)$/);
    if (skillMatch && currentCategory) {
      const name = skillMatch[1].trim();
      const dots = skillMatch[2];
      const filled = (dots.match(/⬤/g) || []).length;
      const total = dots.length;
      currentCategory.skills.push({ name, filled, total });
    }
  }

  return categories;
}

function parseLanguages(lines) {
  const languages = [];
  for (const line of lines) {
    const match = line.match(/^-\s+(.+?)\s*[—-]\s*(.+)$/);
    if (match) {
      languages.push({ name: match[1].trim(), level: match[2].trim() });
    }
  }
  return languages;
}

function parseExperience(lines) {
  const experiences = [];
  let current = null;

  for (const line of lines) {
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      if (current) experiences.push(current);
      current = { role: h3Match[1].trim(), date: '', company: '', bullets: [] };
      continue;
    }

    const dateMatch = line.match(/^\*\*(.+?)\*\*\s*[··]\s*(.+)$/);
    if (dateMatch && current) {
      current.date = dateMatch[1].trim();
      current.company = dateMatch[2].trim();
      continue;
    }

    const bulletMatch = line.match(/^-\s+(.+)$/);
    if (bulletMatch && current) {
      current.bullets.push(bulletMatch[1].trim());
    }
  }

  if (current) experiences.push(current);
  return experiences;
}

function parseEducation(lines) {
  const education = [];
  let current = null;

  for (const line of lines) {
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      if (current) education.push(current);
      current = { degree: h3Match[1].trim(), school: '', details: '' };
      continue;
    }

    if (line.startsWith('**') && line.endsWith('**') && current) {
      current.school = line.slice(2, -2).trim();
      continue;
    }

    if (line.startsWith('- ') && current) {
      current.details = line.slice(2).trim();
    }
  }

  if (current) education.push(current);
  return education;
}

export function parseCV(src) {
  const { data, body } = parseFrontmatter(src);
  const lines = body.split('\n');

  // Encontrar secciones por encabezados ##
  const sections = {};
  let currentSection = 'profile';
  let sectionLines = [];

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      sections[currentSection] = sectionLines;
      // Normalizar clave de sección: minúsculas, sin acentos, guiones bajos
      currentSection = normalize(h2Match[1].trim()).replace(/\s+/g, '_');
      sectionLines = [];
    } else {
      sectionLines.push(line);
    }
  }
  sections[currentSection] = sectionLines;

  return {
    // Frontmatter
    name: data.name || '',
    title: data.title || '',
    location: data.location || '',
    email: data.email || '',
    phone: data.phone || '',
    github: data.github || '',

    // Secciones parseadas (claves normalizadas sin acentos)
    profile: sections.profile?.join('\n').trim() || '',
    experience: parseExperience(sections.experiencia_profesional || []),
    skills: parseSkills(sections.habilidades_tecnicas || []),
    languages: parseLanguages(sections.idiomas || []),
    achievements: sections.logros_destacados?.join('\n').trim() || '',
    education: parseEducation(sections.educacion || []),
    links: sections.enlaces?.join('\n').trim() || '',
  };
}

export const cv = parseCV(read('/content/cv.md'));

/* ---------- Fechas ---------- */

export function formatDate(iso, style = 'long') {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const options = {
    long: { day: 'numeric', month: 'long', year: 'numeric' },
    short: { day: 'numeric', month: 'short' },
    shortYear: { day: 'numeric', month: 'short', year: 'numeric' },
  }[style];
  return new Intl.DateTimeFormat(site.lang, options).format(date);
}

export function todayLong() {
  return new Intl.DateTimeFormat(site.lang, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

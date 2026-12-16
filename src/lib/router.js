import { useEffect, useState } from 'react';

/**
 * Enrutador mínimo basado en el hash de la URL (#/escritos/mi-texto).
 * Funciona en cualquier alojamiento estático sin configuración extra.
 */
function currentPath() {
  const raw = window.location.hash.replace(/^#/, '').split('?')[0];
  return raw.replace(/\/+$/, '') || '/';
}

export function useRoute() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onChange = () => {
      setPath(currentPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return path;
}

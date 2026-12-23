import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const scrollPositions = new Map<string, number>();
const RESTORE_WINDOW_MS = 600;

// Guarda la posición de scroll de cada página (por location.key) y la
// restaura al volver atrás (POP). Al navegar hacia una página nueva (PUSH),
// siempre arranca arriba.
export function useScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const keyRef = useRef(location.key);

  useEffect(() => {
    const handleScroll = () => {
      scrollPositions.set(keyRef.current, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    // Se actualiza acá (no en un efecto aparte) para que quede en vigor
    // antes de que pueda dispararse cualquier evento de scroll posterior.
    keyRef.current = location.key;

    if (navigationType === 'POP') {
      const saved = scrollPositions.get(location.key);
      if (saved != null) {
        // Las imágenes del catálogo todavía pueden estar cargando en este
        // punto, así que el documento es más bajo de lo que será en breve
        // y el navegador recorta el scroll. Reintentamos por un ratito
        // hasta que el layout se estabilice en la posición real.
        let cancelled = false;
        const deadline = Date.now() + RESTORE_WINDOW_MS;
        const chase = () => {
          if (cancelled) return;
          window.scrollTo(0, saved);
          if (Date.now() < deadline) requestAnimationFrame(chase);
        };
        chase();
        return () => {
          cancelled = true;
        };
      }
    }
    window.scrollTo(0, 0);
  }, [location.key, navigationType]);
}

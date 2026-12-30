import { useEffect, useRef, useState } from "react";

// Avisa quando o elemento aparece na tela
export function useAoRolar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) {
        setVisivel(true);
        observador.disconnect();
      }
    });
    if (ref.current) observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return { ref, visivel };
}

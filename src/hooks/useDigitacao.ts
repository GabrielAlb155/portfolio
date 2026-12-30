import { useEffect, useState } from "react";

// Revela o texto uma letra por vez
export function useDigitacao(texto: string, atraso = 0, velocidade = 70) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (total >= texto.length) return;
    const tempo = setTimeout(
      () => setTotal(total + 1),
      total === 0 ? atraso : velocidade
    );
    return () => clearTimeout(tempo);
  }, [total, texto, atraso, velocidade]);

  return texto.slice(0, total);
}

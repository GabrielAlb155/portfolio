import { useEffect, useState } from "react";

export function useTema() {
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem("tema") ?? "escuro";
    } catch {
      return "escuro";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("tema", tema);
    } catch {
    }
  }, [tema]);

  const alternar = () => setTema((t) => (t === "escuro" ? "claro" : "escuro"));

  return { tema, alternar };
}
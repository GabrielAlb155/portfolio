import { useState } from "react";
import { useTema } from "../hooks/useTema";
import estilos from "./Header.module.css";

const links = [
  ["inicio", "Início"],
  ["sobre", "Sobre Mim"],
  ["habilidades", "Habilidades"],
  ["projetos", "Projetos"],
  ["contato", "Contato"],
];

export function Header() {
  const { tema, alternar } = useTema();
  const [aberto, setAberto] = useState(false);

  return (
    <header className={estilos.header}>
      <button
        className={estilos.menu}
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir menu"
        aria-expanded={aberto}
      >
        ☰
      </button>
      <a href="#inicio" className={estilos.logo}>Portfólio</a>
      <button
        className={estilos.chave}
        onClick={alternar}
        aria-label="Alternar modo claro e escuro"
        aria-pressed={tema === "claro"}
      />
      {aberto && (
        <nav className={estilos.nav}>
          {links.map(([id, nome]) => (
            <a key={id} href={`#${id}`} onClick={() => setAberto(false)}>{nome}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

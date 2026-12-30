import { projetos } from "../data/dados";
import { ProjetoCard } from "./ProjetoCard";
import estilos from "./Projetos.module.css";

const grupos = [
  { titulo: "Destaques", lista: projetos.slice(0, 3) },
  { titulo: "Outros projetos", lista: projetos.slice(3) },
];

export function Projetos() {
  return (
    <section id="projetos">
      <h2>Projetos</h2>
      {grupos.map((grupo) => (
        <div key={grupo.titulo}>
          <h3 className={estilos.subtitulo}>{grupo.titulo}</h3>
          <div className={estilos.grade}>
            {grupo.lista.map((p) => (
              <ProjetoCard key={p.titulo} projeto={p} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

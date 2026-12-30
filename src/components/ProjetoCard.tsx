import type { projetos } from "../data/dados";
import { tecnologias } from "../data/habilidades";
import estilos from "./Projetos.module.css";

type Props = { projeto: (typeof projetos)[number] };

export function ProjetoCard({ projeto }: Props) {
  return (
    <article className={estilos.card} tabIndex={0}>
      <div className={estilos.capa}>
        <img src={import.meta.env.BASE_URL + projeto.imagem} alt={`Tela do projeto ${projeto.titulo}`} />
        <div className={estilos.sobrepor}>
          <h4>{projeto.titulo}</h4>
          <div className={estilos.icones}>
            {projeto.tecnologias.map((t) => {
              const Icone = tecnologias.find((item) => item.nome === t)?.Icone;
              return Icone ? <Icone key={t} title={t} /> : <span key={t}>{t}</span>;
            })}
          </div>
        </div>
      </div>
      <div className={estilos.painel}>
        <p>{projeto.descricao}</p>
        <div className={estilos.links}>
          <a className="botao" href={projeto.repo} target="_blank" rel="noreferrer">Código</a>
          {projeto.demo && (
            <a className="botao cheio" href={projeto.demo} target="_blank" rel="noreferrer">Ver online</a>
          )}
        </div>
      </div>
    </article>
  );
}

import { perfil } from "../data/dados";
import { useDigitacao } from "../hooks/useDigitacao";
import estilos from "./Sobre.module.css";

// Mudar para true depois de colocar curriculo.pdf em public, só tenho curriculo para produção /
const temCurriculo = false;

export function Sobre() {
  const ola = useDigitacao("Olá, eu sou o", 300);
  const nome = useDigitacao(perfil.nome, 1400);
  const cargo = useDigitacao(`${perfil.cargo} | React | Next.js | TypeScript`, 3400, 40);

  return (
    <>
      <section id="inicio" className={estilos.inicio}>
        <div className={estilos.texto}>
          <p className={estilos.ola}>{ola}</p>
          <h1 aria-label={perfil.nome}>{nome}</h1>
          <p className={estilos.cargo}>{cargo}</p>
          <div className={estilos.botoes}>
            {temCurriculo && (
              <a className="botao cheio" href={`${import.meta.env.BASE_URL}curriculo.pdf`} download>
                Baixar CV
              </a>
            )}
            <a className="botao" href="#contato">Entrar em contato</a>
          </div>
        </div>
        <img
          className={estilos.foto}
          src={import.meta.env.BASE_URL + perfil.foto}
          alt={`Foto de ${perfil.nome}`}
        />
      </section>

      <section id="sobre" className={estilos.sobre}>
        <h2>Sobre mim</h2>
        <p>{perfil.resumo}</p>
        <p>{perfil.sobre}</p>
      </section>
    </>
  );
}

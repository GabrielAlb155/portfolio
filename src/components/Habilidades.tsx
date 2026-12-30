import { tecnologias } from "../data/habilidades";
import { useAoRolar } from "../hooks/useAoRolar";
import estilos from "./Habilidades.module.css";

export function Habilidades() {
  const { ref, visivel } = useAoRolar();

  return (
    <section id="habilidades">
      <h2>Habilidades</h2>
      <div ref={ref} className={`${estilos.grade} ${visivel ? estilos.visivel : ""}`}>
        {tecnologias.map(({ nome, Icone }, i) => (
          <div key={nome} className={estilos.card} style={{ animationDelay: `${i * 90}ms` }}>
            <span>{nome}</span>
            <Icone size={34} aria-hidden />
          </div>
        ))}
      </div>
    </section>
  );
}

import { useState, type ComponentProps } from "react";
import { perfil } from "../data/dados";
import estilos from "./Contato.module.css";

const endereco = "https://api.web3forms.com/submit";
const chave = "b560007c-2d84-4877-86bc-84c3f98d6445";

export function Contato() {
  const [status, setStatus] = useState("");

  const enviar: ComponentProps<"form">["onSubmit"] = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Enviando...");
    try {
      const resposta = await fetch(endereco, {
        method: "POST",
        body: new FormData(form),
      });
      const retorno = await resposta.json();
      if (!retorno.success) throw new Error();
      form.reset();
      setStatus("Mensagem enviada! Responderei em breve.");
    } catch {
      setStatus(`Não foi possível enviar. Escreva para ${perfil.email}`);
    }
  };

  return (
    <section id="contato">
      <h2>Contato</h2>
      <form className={estilos.form} onSubmit={enviar}>
        <input type="hidden" name="access_key" value={chave} />
        <input name="name" placeholder="Seu nome" aria-label="Seu nome" required />
        <input name="email" type="email" placeholder="Seu e-mail" aria-label="Seu e-mail" required />
        <textarea name="message" placeholder="Sua mensagem" aria-label="Sua mensagem" rows={5} required />
        <button className="botao cheio" type="submit" disabled={status === "Enviando..."}>
          Enviar mensagem
        </button>
        <p role="status">{status}</p>
      </form>
      <div className={estilos.redes}>
        <a className="botao" href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="botao" href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}

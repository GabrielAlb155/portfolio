import { Header } from "./components/Header";
import { Sobre } from "./components/Sobre";
import { Habilidades } from "./components/Habilidades";
import { Projetos } from "./components/Projetos";
import { Contato } from "./components/Contato";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Sobre />
        <Habilidades />
        <Projetos />
        <Contato />
      </main>
    </>
  );
}

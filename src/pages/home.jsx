import "../styles/home.css";

import TypingText from "../components/fontdigit/TypingText";
import Particles from "../components/Particles/particles.jsx";
import Nav from "../components/navigation/Nav";
import Register from "../components/register/Register.jsx";
import Footer from "../components/footer/Footer.jsx";

function Home({ mudarTela, telaAtual }) {
  const texts = [
    "Seja bem-vindo!",
    "Faça aqui sua dieta grátis",
    "Registre seu email aqui no Dieta I.A."
  ];

  return (
    <>
      {/* Seção principal do Home */}
      <header className="sidebar">
        {/* Partículas atrás do conteúdo */}
        <Particles count={80} />

        {/* Navegação */}
        <Nav mudarTela={mudarTela} telaAtual={telaAtual} />

        {/* Conteúdo principal */}
        <main className="main-content">
          <h1 className="title">Dieta I.A</h1>
          <TypingText texts={texts} />
        </main>

        {/* Elemento visual */}
        <div className="marquee">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </header>

      {/* Bloco Register — abaixo do conteúdo principal */}
      <section className="home-register">
        <Register />
      </section>
      <br />
      <br />
      <br />
      <br />
      {/* Footer — no final da Home */}
      <Footer />
    </>
  );
}

export default Home;

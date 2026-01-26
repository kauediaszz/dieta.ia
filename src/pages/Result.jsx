import React from "react";
import Nav from "../components/navigation/Nav";
import "../styles/result.css";

export default function Result({ mudarTela, telaAtual, resultadoFinal }) {
  const navColor = "#ff0054";

  return (
    <div className="result-container">
      <header className="result-header">
        <Nav mudarTela={mudarTela} telaAtual={telaAtual} bgColor={navColor} />
      </header>

      <main className="result-main">
        <h1>Resultado Metabólico</h1>

        {!resultadoFinal ? (
          <p>Carregando...</p>
        ) : (
          <div className="summary-cards">
            <div className="summary-card">
              <h3>IMC</h3>
              <p>{resultadoFinal.imc}</p>
            </div>

            <div className="summary-card">
              <h3>Gasto Calórico Diário</h3>
              <p>{resultadoFinal.tdee} kcal</p>
            </div>
          </div>
        )}

        <div className="dieta-aviso">
          🚧 Em breve a Inteligência Artificial irá gerar sua dieta personalizada
          automaticamente.
        </div>

        <button className="result-btn" onClick={() => mudarTela("home")}>
          Refazer
        </button>
      </main>
    </div>
  );
}

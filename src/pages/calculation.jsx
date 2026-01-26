import React, { useEffect, useState } from "react";
import Nav from "../components/navigation/Nav";
import "../styles/calculation.css";

const QUESTIONS = [
  {
    id: "sexo",
    pergunta: "Qual é o seu sexo?",
    tipo: "select",
    opcoes: ["Masculino", "Feminino"],
  },
  {
    id: "idade",
    pergunta: "Qual é a sua idade?",
    tipo: "number",
  },
  {
    id: "peso",
    pergunta: "Qual é o seu peso em kg?",
    tipo: "number",
  },
  {
    id: "altura",
    pergunta: "Qual é a sua altura?",
    tipo: "altura_mask",
  },
  {
    id: "atividade",
    pergunta: "Nível de atividade física",
    tipo: "select",
    opcoes: [
      "Sedentário",
      "Levemente ativo",
      "Moderadamente ativo",
      "Muito ativo",
    ],
  },
  {
    id: "objetivo",
    pergunta: "Qual é o seu objetivo com a dieta?",
    tipo: "select",
    opcoes: [
      "Emagrecer",
      "Ganhar massa muscular",
      "Manutenção do peso",
      "Dieta proteica",
      "Low carb",
    ],
  },
  {
    id: "preferencias",
    pergunta: "Quais são suas preferências alimentares?",
    tipo: "text",
  },
];

export default function Calculation({
  mudarTela,
  telaAtual,
  setRespostas,
  setResultadoFinal,
}) {
  const navColor = "#ff0054";

  const [idx, setIdx] = useState(0);
  const [valorAtual, setValorAtual] = useState("");
  const [acumulador, setAcumulador] = useState({});

  useEffect(() => {
    const qid = QUESTIONS[idx].id;
    setValorAtual(acumulador[qid] ?? "");
  }, [idx, acumulador]);

  function aplicarMascaraAltura(valor) {
    let v = valor.replace(/\D/g, "");
    if (v.length > 2) {
      v = v.substring(0, 1) + "," + v.substring(1, 3);
    }
    return v;
  }

  function calcularMetabolico(dados) {
    const altura = parseFloat(dados.altura.replace(",", "."));
    const peso = Number(dados.peso);
    const idade = Number(dados.idade);

    const imc = (peso / (altura * altura)).toFixed(2);

    let bmr =
      dados.sexo === "Masculino"
        ? 88.36 + 13.4 * peso + 4.8 * (altura * 100) - 5.7 * idade
        : 447.6 + 9.2 * peso + 3.1 * (altura * 100) - 4.3 * idade;

    const fatorAtividade = {
      Sedentário: 1.2,
      "Levemente ativo": 1.375,
      "Moderadamente ativo": 1.55,
      "Muito ativo": 1.725,
    };

    const tdee = Math.round(bmr * (fatorAtividade[dados.atividade] || 1.2));

    return { imc, tdee };
  }

  function avancarComValor(novoValor) {
    const qid = QUESTIONS[idx].id;
    const atualizado = { ...acumulador, [qid]: novoValor };
    setAcumulador(atualizado);

    if (idx === QUESTIONS.length - 1) {
      const resultado = calcularMetabolico(atualizado);
      setResultadoFinal(resultado);
      setRespostas(atualizado);
      mudarTela("result");
      return;
    }

    setIdx((i) => i + 1);
  }

  function handleSelectChoice(choice) {
    avancarComValor(choice);
  }

  // ✅ FUNÇÃO CORRIGIDA — BOTÃO FINALIZAR FUNCIONA
  function handleNext(e) {
    e.preventDefault();
    const pergunta = QUESTIONS[idx];

    if (pergunta.tipo === "number") {
      const num = Number(valorAtual);
      if (isNaN(num) || num <= 0) return;
      avancarComValor(num);
      return;
    }

    if (pergunta.tipo === "altura_mask") {
      if (!valorAtual || valorAtual.length < 3) return;
      avancarComValor(valorAtual);
      return;
    }

    if (!valorAtual || String(valorAtual).trim() === "") return;

    avancarComValor(valorAtual.trim());
  }

  function handleBack() {
    if (idx === 0) {
      mudarTela("home");
      return;
    }
    setIdx((i) => i - 1);
  }

  const perguntaAtual = QUESTIONS[idx];

  return (
    <div className="calc-container">
      <aside className="calc-sidebar">
        <div className="logo-area">
          <span className="logo-text">Vamos para as perguntas</span>
        </div>

        <div className="sidebar-content">
          <h1>
            Vamos criar <br /> sua Dieta
          </h1>
          <p>Insira seus dados para receber recomendações personalizadas.</p>
        </div>
      </aside>

      <main className="calc-main">
        <header className="calc-nav-header">
          <Nav mudarTela={mudarTela} telaAtual={telaAtual} bgColor={navColor} />
        </header>

        <div className="calc-form-wrapper">
          <h2 className="form-title">Perguntas</h2>

          <div className="wizard-card">
            <div className="wizard-progress">
              Pergunta {idx + 1} de {QUESTIONS.length}
            </div>

            <div className="wizard-question">
              <label className="question-label">
                {perguntaAtual.pergunta}
              </label>

              {perguntaAtual.tipo === "select" && (
                <div className="select-options">
                  {perguntaAtual.opcoes.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className="option-btn"
                      onClick={() => handleSelectChoice(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {(perguntaAtual.tipo === "number" ||
                perguntaAtual.tipo === "altura_mask" ||
                perguntaAtual.tipo === "text") && (
                <form onSubmit={handleNext} className="input-form">
                  {perguntaAtual.tipo === "text" ? (
                    <textarea
                      value={valorAtual}
                      onChange={(e) => setValorAtual(e.target.value)}
                      rows={4}
                      className="input-textarea"
                    />
                  ) : (
                    <input
                      type={
                        perguntaAtual.tipo === "number" ? "number" : "text"
                      }
                      value={valorAtual}
                      onChange={(e) =>
                        perguntaAtual.tipo === "altura_mask"
                          ? setValorAtual(
                              aplicarMascaraAltura(e.target.value)
                            )
                          : setValorAtual(e.target.value)
                      }
                      placeholder={
                        perguntaAtual.tipo === "altura_mask" ? "1,75" : ""
                      }
                      className="input-number"
                    />
                  )}

                  <div className="actions-row">
                    <button
                      type="button"
                      className="btn-back"
                      onClick={handleBack}
                    >
                      Voltar
                    </button>
                    <button type="submit" className="btn-next">
                      {idx === QUESTIONS.length - 1
                        ? "Finalizar"
                        : "Próxima"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

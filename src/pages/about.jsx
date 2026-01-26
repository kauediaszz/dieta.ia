import React from "react";
import Nav from "../components/navigation/Nav";
import { Calculator, Activity, Heart, Info } from 'lucide-react';
import Particles from "../components/Particles/particles.jsx";
import "../styles/about.css";

export default function About({ mudarTela, telaAtual }) {
  return (
    <div className="about-container">
      <div className="about-particles">
        <Particles count={80} />
      </div>

      <div className="about-content">
        <Nav mudarTela={mudarTela} telaAtual={telaAtual} bgColor="#00ffd5" />
       

        <header className="header-section">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Como Funciona a Calculadora</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Entenda os cálculos e métricas utilizadas para suas recomendações personalizadas
          </p>
        </header>

        <div className="space-y-6">
          {/* TMB SECTION */}
          <section className="info-card">
            <div className="card-title-wrapper">
              <Heart className="w-8 h-8 text-emerald-500" />
              <h2 className="card-title">Taxa Metabólica Basal (TMB)</h2>
            </div>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A TMB representa a quantidade de calorias que seu corpo precisa para manter suas funções vitais em repouso.
            </p>
            <div className="formula-box formula-box-emerald">
              <h3 className="font-bold text-gray-800 mb-3">Fórmula de Harris-Benedict</h3>
              <div className="space-y-3">
                <p className="macro-label text-emerald-700">Para Homens:</p>
                <p className="code-text">TMB = 88.362 + (13.397 × peso) + (4.799 × altura) - (5.677 × idade)</p>
              </div>
            </div>
          </section>

          {/* TDEE SECTION */}
          <section className="info-card">
            <div className="card-title-wrapper">
              <Activity className="w-8 h-8 text-emerald-500" />
              <h2 className="card-title">Gasto Energético Diário Total (TDEE)</h2>
            </div>
            <div className="formula-box formula-box-cyan">
                <p className="code-text">TDEE = TMB × Fator de Atividade</p>
            </div>
          </section>

          {/* IMC SECTION */}
          <section className="info-card">
            <div className="card-title-wrapper">
              <Calculator className="w-8 h-8 text-emerald-500" />
              <h2 className="card-title">Índice de Massa Corporal (IMC)</h2>
            </div>
            <div className="formula-box formula-box-teal">
              <p className="code-text">IMC = peso (kg) ÷ altura² (m)</p>
            </div>
          </section>

          {/* BANNER FINAL */}
          <footer className="important-banner">
            <h2 className="text-2xl font-bold mb-4">Importante Lembrar</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-emerald-200">•</span>
                <span>Sempre consulte um nutricionista antes de iniciar qualquer dieta.</span>
              </li>
            </ul>
          </footer>
        </div>
      </div>
    </div>
  );
}
    
    

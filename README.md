# 🥗 Dieta IA

Aplicação web moderna focada em **experiência do usuário, lógica de negócio e organização de código**, desenvolvida para demonstrar **habilidade prática com React.js e Node.js**, seguindo padrões utilizados no mercado.

> 🚀 **Status:** Front-end em desenvolvimento | Backend (Node.js) planejado

---

## 🎯 Objetivo do Projeto

O **Dieta IA** foi criado com dois focos principais:

1. **Demonstrar domínio técnico em React.js e JavaScript moderno**
2. Servir como **projeto de portfólio**, evidenciando organização, boas práticas e pensamento de produto

Além disso, o projeto simula um cenário real de aplicação que futuramente contará com **backend em Node.js**, regras de negócio mais avançadas e integração com Inteligência Artificial.

Este repositório foi estruturado para mostrar que o desenvolvedor:

* Entende componentização
* Trabalha bem com estados e lógica
* Consegue estruturar aplicações escaláveis

---

## 🧱 Tecnologias Utilizadas

### Front-end

* **React.js** – Biblioteca principal para criação da interface
* **Vite** – Ferramenta de build rápida para projetos React
* **JavaScript (ES6+)**
* **CSS puro** – Estilização manual dos componentes
* **Bootstrap (uso parcial)** – Utilizado em alguns componentes para acelerar a construção de layout e responsividade

> Não há backend, banco de dados ou consumo de API nesta versão.

---

## 🗂️ Estrutura Geral do Projeto

* `src/pages/`

  * `Home.jsx` – Página inicial
  * `Calculation.jsx` – Fluxo de perguntas e cálculos
  * `Result.jsx` – Página de resultado final

* `src/components/`

  * Componentes reutilizáveis (ex: navegação)

* `src/styles/`

  * Arquivos CSS separados por página

---

## 🧠 Lógica do Projeto (Resumo)

* Projeto criado com **Vite + React**

* Estrutura organizada desde o início

* **Home**: tela inicial com botão para iniciar

* **Calculation**:

  * Perguntas exibidas uma por vez (wizard)
  * Perguntas definidas em um array (`QUESTIONS`)
  * Respostas salvas em estado

* **Navegação**:

  * Controle por estado
  * Sem React Router nesta fase

* **Validações**:

  * Apenas dados válidos permitem avançar

* **Cálculos**:

  * IMC e gasto calórico diário (TDEE)
  * Processados no Front-end

* **Result**:

  * Exibe os resultados
  * Indica futura integração com IA

---

## 🚧 Limitações Atuais

* ❌ Não possui backend
* ❌ Não salva dados do usuário
* ❌ Não gera dieta automaticamente
* ❌ Não possui autenticação

---

## 🚀 Próximos Passos (Futuro)

* Integração com backend (Node.js ou Python)
* Consumo de API de Inteligência Artificial
* Geração automática de dietas
* Autenticação de usuários
* Histórico de dietas

---

## 👨‍💻 Autor

Projeto desenvolvido para fins educacionais, com foco em:

* Aprendizado de React
* Organização de código
* Lógica de formulários
* Estruturação de aplicações Front-end

---

📌 **Observação:** Este projeto representa uma base sólida de Front-end pronta para escalar.

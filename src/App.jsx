import { useState, useRef } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";

import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Calculation from "./pages/calculation.jsx";
import Result from "./pages/Result.jsx";

import "./styles/global.css";

function App() {
  const [telaAtual, setTelaAtual] = useState("home");

  const refs = {
    home: useRef(null),
    about: useRef(null),
    calculation: useRef(null),
    
  };

  const pages = {
    home: (
      <div ref={refs.home} className="page">
        <Home mudarTela={setTelaAtual} telaAtual={telaAtual} />
      </div>
    ),

    about: (
      <div ref={refs.about} className="page">
        <About mudarTela={setTelaAtual} telaAtual={telaAtual} />
      </div>
    ),

    calculation: (
      <div ref={refs.calculation} className="page">
        <Calculation
          mudarTela={setTelaAtual}
          telaAtual={telaAtual}
        />
      </div>
    ),

    
  };

  return (
    <SwitchTransition mode="out-in">
      <CSSTransition
        key={telaAtual}
        nodeRef={refs[telaAtual]}
        timeout={200}
        classNames="page"
        unmountOnExit
      >
        {pages[telaAtual]}
      </CSSTransition>
    </SwitchTransition>
  );
}

export default App;

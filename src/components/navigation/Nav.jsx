import React from "react";

function hexToRgba(hex, alpha = 1) {
  if (!hex) return undefined;
  const h = hex.replace('#', '');
  const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Nav({ mudarTela, telaAtual, bgColor, textColor }) {
  const navStyle = bgColor ? { background: bgColor } : undefined;
  const activeStyle = textColor ? { color: textColor, fontWeight: 700 } : undefined;
  const inactiveStyle = textColor ? { color: hexToRgba(textColor, 0.85) } : undefined;

  return (
    <nav className="navigation" style={navStyle}>
      <button
        className={telaAtual === "home" ? "nav-item active" : "nav-item"}
        onClick={() => mudarTela("home")}
        style={telaAtual === "home" ? activeStyle : undefined}
      >
        HOME
      </button>

      <button
        className={telaAtual === "calculation" ? "nav-item active" : "nav-item inactive"}
        onClick={() => mudarTela("calculation")}
        style={telaAtual === "calculation" ? activeStyle : inactiveStyle}
      >
        Calculation
      </button>

      <button
        className={telaAtual === "about" ? "nav-item active" : "nav-item inactive"}
        onClick={() => mudarTela("about")}
        style={telaAtual === "about" ? activeStyle : inactiveStyle}
      >
        About
      </button>
    </nav>
  );
}

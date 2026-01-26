import { useState, useEffect } from "react";
import "../../styles/global.css"; // caminho atualizado após mover para pasta fontdigit

const TypingText = ({ texts, typingSpeed = 100, erasingSpeed = 50, delay = 1500 }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let timeout;

    // digitando
    if (charIndex < texts[textIndex].length) {
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + texts[textIndex][charIndex]);
        setCharIndex(charIndex + 1);
      }, typingSpeed);
    } 
    // esperando antes de apagar
    else if (charIndex === texts[textIndex].length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), delay);
    } 
    // apagando
    else if (charIndex > texts[textIndex].length) {
      timeout = setTimeout(() => {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setCharIndex(0);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }, erasingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, displayedText, textIndex, texts, typingSpeed, erasingSpeed, delay]);

  return (
    <div className="typing-container">
      <span>{displayedText}</span>
      <span className="cursor">|</span>
    </div>
  );
};

export default TypingText;

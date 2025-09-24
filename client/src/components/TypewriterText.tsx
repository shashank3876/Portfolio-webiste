import { useState, useEffect } from "react";

interface TypewriterTextProps {
  texts: string[];
  className?: string;
}

export function TypewriterText({ texts, className = "" }: TypewriterTextProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const typeEffect = () => {
      const fullText = texts[currentTextIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }

      let typeSpeed = 100;

      if (isDeleting) {
        typeSpeed /= 2;
      }

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2000;
        setIsDeleting(true);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentTextIndex((currentTextIndex + 1) % texts.length);
        typeSpeed = 500;
      }

      timeout = setTimeout(typeEffect, typeSpeed);
    };

    timeout = setTimeout(typeEffect, 100);

    return () => {
      clearTimeout(timeout);
    };
  }, [currentText, isDeleting, currentTextIndex, texts]);

  return (
    <span className={`typewriter-text ${className}`} data-testid="typewriter-text">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

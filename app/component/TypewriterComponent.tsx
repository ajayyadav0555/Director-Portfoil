import { useEffect, useState } from "react";

const TypewriterComponent = ({ options }: { options: any }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState("");

  useEffect(() => {
    const words = options.strings;
    const delay = 150; // speed of typing

    if (currentIndex < words.length) {
      const word = words[currentIndex];
      if (currentWord.length < word.length) {
        const timeoutId = setTimeout(() => {
          setCurrentWord(word.slice(0, currentWord.length + 1));
        }, delay);
        return () => clearTimeout(timeoutId);
      } else {
        const timeoutId = setTimeout(() => {
          setCurrentIndex(currentIndex + 1);
          setCurrentWord("");
        }, 1000); // pause after each word
        return () => clearTimeout(timeoutId);
      }
    } else {
      // loop after all words are typed
      const timeoutId = setTimeout(() => {
        setCurrentIndex(0);
        setCurrentWord("");
      }, 2000);
      return () => clearTimeout(timeoutId);
    }
  }, [currentWord, currentIndex, options.strings]);

  return (
    <span className="typewriter-text">{currentWord}</span>
  );
};



export default TypewriterComponent;
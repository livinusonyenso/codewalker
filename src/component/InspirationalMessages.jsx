import React, { useState, useEffect } from 'react';

const messages = [
  "Build systems that work while you sleep.",
  "Your dream tech career is closer than you think.",
  "Escape the chaos. Embrace freedom.",
  "The best investment is in yourself.",
  "From overwhelmed to optimized in 90 days.",
  "Join a community that grows together.",
];

function Typewriter() {
  const [displayedText, setDisplayedText] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < messages[messageIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + messages[messageIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 100); // Typing speed

      return () => clearTimeout(timeout);
    } else {
      const pauseTimeout = setTimeout(() => {
        setDisplayedText("");
        setCharIndex(0);
        setMessageIndex((prev) => (prev + 1) % messages.length);
      }, 2000); // Pause between messages

      return () => clearTimeout(pauseTimeout);
    }
  }, [charIndex, messageIndex]);

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl md:text-5xl font-bold text-green-600 mb-4">
        <span>{displayedText}</span>
        <span className="blinking-cursor">|</span>
      </h1>
      <style jsx>{`
        .blinking-cursor {
          opacity: 1;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
      
    </div>
  );
}

export default Typewriter;

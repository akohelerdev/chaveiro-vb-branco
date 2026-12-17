import React from 'react';
import { m } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({ text, className = '', delay = 0 }) => {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap justify-center lg:justify-start gap-x-[0.22em] ${className}`}>
      {words.map((word, i) => (
        <m.span
          key={i}
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
        </m.span>
      ))}
    </span>
  );
};

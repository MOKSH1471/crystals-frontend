import React from 'react';

interface TextRevealProps {
  text: string;
  italicWord?: string;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  italicWord,
  className = '',
}) => {
  const words = text.split(' ');

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        const isItalic = italicWord && cleanWord.toLowerCase() === italicWord.toLowerCase();

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              marginRight: '0.3em',
              animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s both`,
            }}
            className={isItalic ? 'italic-accent' : ''}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};

export default TextReveal;

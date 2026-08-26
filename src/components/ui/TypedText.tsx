import React, { useState, useEffect } from 'react';

interface TypedTextProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  backDelay?: number;
}

export const TypedText: React.FC<TypedTextProps> = ({
  strings,
  typeSpeed = 70,
  backSpeed = 40,
  backDelay = 1800,
}) => {
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullString = strings[currentStringIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (currentText.length < fullString.length) {
        timer = setTimeout(() => {
          setCurrentText(fullString.substring(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, backDelay);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullString.substring(0, currentText.length - 1));
        }, backSpeed);
      } else {
        setIsDeleting(false);
        setCurrentStringIndex((prev) => (prev + 1) % strings.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentStringIndex, strings, typeSpeed, backSpeed, backDelay]);

  return (
    <span>
      {currentText}
      <span className="inline-block w-0.5 h-6 ml-1 bg-primary align-middle animate-pulse" />
    </span>
  );
};

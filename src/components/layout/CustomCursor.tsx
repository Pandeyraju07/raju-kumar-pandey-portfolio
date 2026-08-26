import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable for desktop pointer devices
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if target or parent has custom cursor context
      const target = e.target as HTMLElement | null;
      const cursorElem = target?.closest('[data-cursor]') as HTMLElement | null;

      if (cursorElem) {
        const type = cursorElem.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorText('VIEW');
          setIsHovered(true);
        } else if (type === 'explore') {
          setCursorText('EXPLORE');
          setIsHovered(true);
        } else if (type === 'open') {
          setCursorText('OPEN');
          setIsHovered(true);
        } else if (type === 'copy') {
          setCursorText('COPY');
          setIsHovered(true);
        } else {
          setCursorText('');
          setIsHovered(true);
        }
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="custom-cursor hidden md:flex items-center justify-center font-mono text-[9px] font-bold tracking-widest uppercase transition-transform duration-75 ease-out select-none"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: isHovered && cursorText ? '56px' : isHovered ? '24px' : '8px',
        height: isHovered && cursorText ? '24px' : isHovered ? '24px' : '8px',
        borderRadius: '9999px',
        backgroundColor: isHovered 
          ? 'var(--brand-accent)' 
          : 'var(--brand-accent)',
        color: '#FFFFFF',
        opacity: isVisible ? 0.95 : 0,
        boxShadow: isHovered ? '0 0 16px rgba(59, 130, 246, 0.4)' : 'none',
        transform: 'translate(-50%, -50%)',
      }}
    >
      {cursorText}
    </div>
  );
};

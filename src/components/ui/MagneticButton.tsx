import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: 'arrow-right' | 'arrow-up-right' | 'none';
  className?: string;
  dataCursor?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = 'arrow-right',
  className = '',
  dataCursor
}) => {
  const buttonRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.15;
    const deltaY = (e.clientY - centerY) * 0.15;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles = "relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium transition-transform duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2";
  
  const variantStyles = {
    primary: "bg-accent text-white hover:bg-accent-hover shadow-sm hover:shadow-md hover:shadow-accent/20",
    secondary: "border border-subtle bg-surface-elevated text-text-primary hover:border-border-highlight hover:bg-muted/80",
    ghost: "text-text-secondary hover:text-text-primary hover:bg-muted/50"
  };

  const content = (
    <>
      <span className="tracking-tight">{children}</span>
      {icon === 'arrow-right' && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
      {icon === 'arrow-up-right' && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </>
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`
  };

  if (href) {
    return (
      <a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        data-cursor={dataCursor}
        className={`group ${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      data-cursor={dataCursor}
      className={`group ${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {content}
    </button>
  );
};

import type { ReactNode } from 'react';
import './Button.scss';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Button({ children, onClick, className }: ButtonProps) {
  return (
    <button
      className={className ? `button ${className}` : 'button'}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

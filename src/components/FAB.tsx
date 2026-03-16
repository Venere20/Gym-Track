import type  { ReactNode } from 'react';

interface FABProps {
  icon: ReactNode;
  onClick: () => void;
  label?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function FAB({
  icon,
  onClick,
  label,
  variant = 'primary',
  className = '',
}: FABProps) {
  const bgColor = variant === 'primary' 
    ? 'bg-primary hover:bg-primary-soft' 
    : 'bg-muted hover:bg-border';

  return (
    <button
      onClick={onClick}
      title={label}
      className={`
        ${bgColor} text-white
        h-14 w-14 rounded-full
        shadow-2xl border-2 border-white/20
        flex items-center justify-center
        transition-all active:scale-90
        ${className}
      `}
    >
      {icon}
    </button>
  );
}

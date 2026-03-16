import  type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  interactive = false,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white/5 backdrop-blur-md border border-white/8 rounded-2xl
        ${interactive ? 'cursor-pointer hover:shadow-glass transition-all active:scale-95' : ''}
        shadow-glass-sm p-4
        ${className}
      `}
    >
      {children}
    </div>
  );
}

import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  hover = false, 
  padding = 'md' 
}) => {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div className={clsx(
      'bg-white rounded-2xl shadow-lg border border-gray-100',
      hover && 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
      paddings[padding],
      className
    )}>
      {children}
    </div>
  );
};

export default Card;
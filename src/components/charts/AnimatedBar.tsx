import React from 'react';
import { motion } from 'motion/react';

interface AnimatedBarProps {
  value: number;
  maxValue?: number;
  label: string;
  color: string;
  height?: number;
  className?: string;
}

export function AnimatedBar({ 
  value, 
  maxValue = 100, 
  label, 
  color, 
  height = 20,
  className = ""
}: AnimatedBarProps) {
  const percentage = (value / maxValue) * 100;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between items-center">
        <span className="text-sm text-foreground">{label}</span>
        <span className="text-sm font-mono text-muted-foreground">{value}/{maxValue}</span>
      </div>
      
      <div 
        className="w-full bg-muted rounded-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <motion.div
          className="h-full rounded-full relative"
          style={{ 
            backgroundColor: color,
            boxShadow: `0 0 15px ${color}40`
          }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            style={{
              animation: 'shimmer 2s infinite'
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

// Add shimmer animation to global styles
const style = document.createElement('style');
style.textContent = `
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;
document.head.appendChild(style);
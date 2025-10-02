import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  showBack?: boolean;
}

export function Navigation({ currentPage, onNavigate, showBack = false }: NavigationProps) {
  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50 p-4 bg-card/90 backdrop-blur-lg border-b border-primary/20 glow-primary"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between max-w-md mx-auto">
        {showBack ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="p-2 hover:bg-accent/50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        ) : (
          <div className="w-9" />
        )}
        
        <h1 className="text-center text-primary futuristic-font neon-text">
        CIRRUS
        </h1>
        
        {currentPage !== 'home' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="p-2 hover:bg-accent/50"
          >
            <Home className="w-5 h-5" />
          </Button>
        )}
        
        {currentPage === 'home' && <div className="w-9" />}
      </div>
    </motion.div>
  );
}
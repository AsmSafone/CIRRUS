import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Info, BarChart3, Layers, Wrench, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const navigationCards = [
  {
    id: 'overview',
    title: 'Overview',
    description: 'Learn about our Mars recycling technology',
    icon: BarChart3,
    gradient: 'from-purple-600 to-pink-600'
  },
  {
    id: 'system-info',
    title: 'System Info',
    description: 'Jezero Crater waste management dashboard',
    icon: Info,
    gradient: 'from-blue-600 to-purple-600'
  },
  {
    id: 'materials',
    title: 'Materials Library',
    description: 'Explore recyclable materials with 3D models',
    icon: Layers,
    gradient: 'from-pink-600 to-red-600'
  },
  {
    id: 'construction',
    title: 'Construction Hub',
    description: 'Browse buildable projects and blueprints',
    icon: Wrench,
    gradient: 'from-red-600 to-orange-600'
  },
  {
    id: 'demo',
    title: 'Interactive Demo',
    description: 'Step-by-step building guide with 3D models',
    icon: Play,
    gradient: 'from-orange-600 to-yellow-600'
  }
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <motion.div 
      className="min-h-screen bg-background pb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1660251146550-40e7c9d841b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwbGFuZHNjYXBlJTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NTkzNDI3ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mars landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <motion.div 
          className="absolute bottom-8 left-4 right-4 text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-3xl mb-2 text-primary futuristic-font neon-text">SpaceTrash Hack</h1>
          <p className="text-muted-foreground">Revolutionizing Recycling on Mars</p>
        </motion.div>
      </div>

      {/* Navigation Cards */}
      <div className="px-4 mt-8 max-w-md mx-auto space-y-4">
        {navigationCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
          >
            <Card 
              className="relative overflow-hidden cursor-pointer group hover:scale-105 transition-all duration-300 futuristic-border glow-accent"
              onClick={() => onNavigate(card.id)}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${card.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className="relative p-6 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${card.gradient} shadow-lg`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg mb-1">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
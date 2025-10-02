import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Play, Clock, Users, Wrench } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 'solar-collector',
    name: 'Solar Energy Collector',
    category: 'Energy',
    difficulty: 'Intermediate',
    duration: '4 hours',
    materials: ['Recycled Plastic Composite', 'Reclaimed Metal Alloy', 'Glass Fiber'],
    description: 'Efficient solar panel assembly for Mars habitat power generation.',
    image: 'https://images.unsplash.com/photo-1662601311311-c4422d17abf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwdGVjaG5vbG9neSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU5MzQzNzk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Mars Facts - Atmospheric Conditions',
      url: 'https://mars.nasa.gov/all-about-mars/facts/',
      description: 'NASA data on Mars solar radiation and energy requirements'
    }
  },
  {
    id: 'habitat-panel',
    name: 'Insulation Panel',
    category: 'Structure',
    difficulty: 'Beginner',
    duration: '2 hours',
    materials: ['Ceramic Insulation', 'Recycled Plastic Composite'],
    description: 'Thermal insulation panel for Mars habitat walls and floors.',
    image: 'https://images.unsplash.com/photo-1721556729563-2e3baada181e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGNvbnN0cnVjdGlvbiUyMGJ1aWxkaW5nfGVufDF8fHx8MTc1OTM0Mjc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Dual Use of Packaging on the Moon',
      url: 'https://ntrs.nasa.gov/citations/20200002906',
      description: 'NASA research on habitat construction and insulation systems'
    }
  },
  {
    id: 'water-filter',
    name: 'Water Filtration Unit',
    category: 'Life Support',
    difficulty: 'Advanced',
    duration: '6 hours',
    materials: ['Glass Fiber Reinforcement', 'Ceramic Insulation', 'Reclaimed Metal Alloy'],
    description: 'Advanced water purification system for Mars colony water recycling.',
    image: 'https://images.unsplash.com/photo-1662647344062-b0cdb1ed7227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGZpbHRyYXRpb24lMjBzeXN0ZW0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1OTM0Mzc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Waste Management Options for Long-Duration Missions',
      url: 'https://ntrs.nasa.gov/citations/20190001707',
      description: 'NASA research on water recycling and life support systems'
    }
  }
];

interface ConstructionPageProps {
  onNavigate: (page: string, projectId?: string) => void;
}

export function ConstructionPage({ onNavigate }: ConstructionPageProps) {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-background pt-20 pb-8"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="px-4 max-w-md mx-auto">
        <motion.div 
          className="text-center mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-2xl mb-4 text-primary">Construction Hub</h1>
          <p className="text-muted-foreground">
            Browse buildable projects and view blueprints
          </p>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 futuristic-border glow-accent">
                {/* Project Image */}
                <div className="relative h-48">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getDifficultyColor(project.difficulty)} text-white border-0`}>
                      {project.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg text-white mb-1">{project.name}</h3>
                    <p className="text-sm text-white/80">{project.category}</p>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Wrench className="w-3 h-3" />
                      <span>{project.materials.length} materials</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Blueprint
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => onNavigate('demo', project.id)}
                    >
                      <Play className="w-4 h-4 mr-1" />
                      Start Build
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Blueprint Modal */}
        <AnimatePresence>
          {selectedProject && (
            <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
              <DialogContent className="max-w-sm mx-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl text-primary">
                    {selectedProject.name} Blueprint
                  </DialogTitle>
                </DialogHeader>
                
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Blueprint Schematic */}
                  <div className="relative h-48 rounded-xl overflow-hidden glow-secondary">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1716698288651-b0b8698ea2f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlcHJpbnQlMjBlbmdpbmVlcmluZyUyMHNjaGVtYXRpY3xlbnwxfHx8fDE3NTkzNDQ1Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt={`${selectedProject.name} blueprint schematic`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 text-center">
                      <p className="text-sm text-white">Technical Schematic</p>
                      <p className="text-xs text-white/80">Engineering Blueprint</p>
                    </div>
                  </div>

                  {/* Required Materials */}
                  <div>
                    <h4 className="mb-3">Required Materials</h4>
                    <div className="space-y-2">
                      {selectedProject.materials.map((material, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="text-sm">{material}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Duration</div>
                      <div className="text-sm">{selectedProject.duration}</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Difficulty</div>
                      <div className="text-sm">{selectedProject.difficulty}</div>
                    </div>
                  </div>

                  {/* NASA Reference */}
                  {selectedProject.nasaReference && (
                    <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                      <div className="text-xs text-primary font-medium mb-2 flex items-center gap-1">
                        <span>🔗</span>
                        NASA Research Reference
                      </div>
                      <a 
                        href={selectedProject.nasaReference.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:text-primary/80 underline block mb-1"
                      >
                        {selectedProject.nasaReference.title}
                      </a>
                      <p className="text-xs text-muted-foreground">{selectedProject.nasaReference.description}</p>
                    </div>
                  )}

                  <Button 
                    className="w-full" 
                    onClick={() => {
                      setSelectedProject(null);
                      onNavigate('demo', selectedProject.id);
                    }}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Building
                  </Button>
                </motion.div>
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
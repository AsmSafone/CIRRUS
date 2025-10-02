import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn, CheckCircle, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const buildingSteps = [
  {
    id: 1,
    title: 'Prepare Base Framework',
    instruction: 'Start by assembling the main structural frame using recycled metal alloy components.',
    materials: ['Reclaimed Metal Alloy'],
    completedParts: 1,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGZyYW1ld29yayUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NTkzNDQ1MjF8MA&ixlib=rb-4.1.0&q=80&w=400',
    materialIcon: '🔩'
  },
  {
    id: 2,
    title: 'Install Primary Components',
    instruction: 'Attach the primary functional components to the framework structure.',
    materials: ['Recycled Plastic Composite'],
    completedParts: 2,
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wb25lbnQlMjBhc3NlbWJseXxlbnwxfHx8fDE3NTkzNDQ1MjF8MA&ixlib=rb-4.1.0&q=80&w=400',
    materialIcon: '🔧'
  },
  {
    id: 3,
    title: 'Add Insulation Layer',
    instruction: 'Apply ceramic insulation material for thermal protection and efficiency.',
    materials: ['Ceramic Insulation'],
    completedParts: 3,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1bGF0aW9uJTIwbWF0ZXJpYWx8ZW58MXx8fHwxNzU5MzQ0NTIxfDA&ixlib=rb-4.1.0&q=80&w=400',
    materialIcon: '🛡️'
  },
  {
    id: 4,
    title: 'Connect Systems',
    instruction: 'Wire and connect all electrical systems using glass fiber reinforcement.',
    materials: ['Glass Fiber Reinforcement'],
    completedParts: 4,
    image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwd2lyaW5nJTIwc3lzdGVtc3xlbnwxfHx8fDE3NTkzNDQ1MjF8MA&ixlib=rb-4.1.0&q=80&w=400',
    materialIcon: '⚡'
  },
  {
    id: 5,
    title: 'Final Assembly',
    instruction: 'Complete the final assembly and run system diagnostics.',
    materials: ['All Components'],
    completedParts: 5,
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbCUyMGFzc2VtYmx5JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkzNDQ1MjF8MA&ixlib=rb-4.1.0&q=80&w=400',
    materialIcon: '✅'
  }
];

interface InteractiveDemoPageProps {
  projectId?: string;
  onNavigate?: (page: string, projectId?: string) => void;
}

export function InteractiveDemoPage({ projectId, onNavigate }: InteractiveDemoPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const nextStep = () => {
    if (currentStep < buildingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / buildingSteps.length) * 100;

  if (isCompleted) {
    return (
      <motion.div 
        className="min-h-screen bg-background pt-20 pb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="px-4 max-w-md mx-auto text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="relative h-64 mb-8 futuristic-border glow-primary overflow-hidden rounded-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwZmluaXNoZWQlMjBwcm9kdWN0fGVufDF8fHx8MTc1OTM0NDUyMXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Completed solar energy collector"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-accent/20 rounded-xl" />
              
              {/* Completion celebration effects */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2 }}
              >
                {/* Sparkle effects */}
                {Array.from({ length: 8 }).map((_, index) => (
                  <motion.div
                    key={index}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    style={{
                      top: `${20 + Math.random() * 60}%`,
                      left: `${10 + Math.random() * 80}%`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ 
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                      y: [-20, -40, -60]
                    }}
                    transition={{
                      duration: 2,
                      delay: index * 0.2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  />
                ))}
              </motion.div>
              
              {/* Success badge overlay */}
              <motion.div
                className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", duration: 0.6 }}
              >
                ✨ COMPLETE
              </motion.div>
            </div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", duration: 0.6 }}
              className="mb-6"
            >
              <CheckCircle className="w-20 h-20 mx-auto text-green-500 mb-4" />
              <h1 className="text-2xl mb-4 text-primary futuristic-font neon-text">Build Complete!</h1>
              <p className="text-muted-foreground mb-8">
                Congratulations! Your Solar Energy Collector is ready for deployment on Mars.
              </p>
            </motion.div>

            <Card className="p-6 mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 futuristic-border glow-accent">
              <h3 className="text-lg mb-4">Project Summary</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Steps Completed:</span>
                  <span>{buildingSteps.length}/{buildingSteps.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Materials Used:</span>
                  <span>4 types</span>
                </div>
                <div className="flex justify-between">
                  <span>Assembly Time:</span>
                  <span>~4 hours</span>
                </div>
              </div>
            </Card>

            <Button className="w-full" onClick={() => {
              if (onNavigate) {
                onNavigate('construction');
              } else {
                setIsCompleted(false);
                setCurrentStep(0);
              }
            }}>
              <Sparkles className="w-4 h-4 mr-2" />
              Build Another Project
            </Button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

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
          <h1 className="text-2xl mb-4 text-primary futuristic-font neon-text">Building: Solar Energy Collector</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Step {currentStep + 1} of {buildingSteps.length}</span>
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
            </div>
            <span>{Math.round(progress)}%</span>
          </div>
        </motion.div>

        {/* 3D Model Viewer with Step-Specific Images */}
        <motion.div 
          className="relative h-64 mb-8 rounded-xl overflow-hidden futuristic-border glow-primary"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Step-specific background image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={buildingSteps[currentStep]?.image || "https://images.unsplash.com/photo-1758640098400-061795902273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGNvbnN0cnVjdGlvbiUyMGJ1aWxkaW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkzNDQ1MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"}
                alt={`${buildingSteps[currentStep]?.title} visualization`}
                className="w-full h-full object-cover opacity-40"
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/30" />
          
          {/* Enhanced 3D Model Visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="relative"
              key={currentStep}
              initial={{ scale: 0.5, opacity: 0, rotateY: -45 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              {/* Solar Panel 3D Model Representation */}
              <div className="relative w-40 h-32">
                {/* Base solar panel structure */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg border-2 border-slate-600 shadow-2xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: currentStep >= 0 ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Solar cells grid overlay */}
                <motion.div
                  className="absolute inset-2 grid grid-cols-4 grid-rows-3 gap-1 p-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: currentStep >= 0 ? 1 : 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {Array.from({ length: 12 }).map((_, index) => (
                    <motion.div
                      key={index}
                      className="bg-blue-900 rounded-sm border border-blue-700"
                      initial={{ scale: 0 }}
                      animate={{ scale: currentStep >= 0 ? 1 : 0 }}
                      transition={{ delay: 0.3 + index * 0.05, duration: 0.2 }}
                    />
                  ))}
                </motion.div>
                
                {/* Component layers that appear with each step */}
                {Array.from({ length: buildingSteps[currentStep]?.completedParts || 0 }).map((_, index) => (
                  <motion.div
                    key={index}
                    className={`absolute rounded-lg border-2 ${
                      index === 0 ? 'bg-blue-500/30 border-blue-400' :
                      index === 1 ? 'bg-green-500/30 border-green-400' :
                      index === 2 ? 'bg-orange-500/30 border-orange-400' :
                      index === 3 ? 'bg-purple-500/30 border-purple-400' :
                      'bg-primary/30 border-primary'
                    }`}
                    style={{
                      top: `${4 + index * 3}px`,
                      left: `${4 + index * 3}px`,
                      right: `${4 + index * 3}px`,
                      bottom: `${4 + index * 3}px`,
                    }}
                    initial={{ scale: 0, rotateX: -90 }}
                    animate={{ scale: 1, rotateX: 0 }}
                    transition={{ delay: index * 0.3, duration: 0.5, type: "spring" }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* 3D Interaction Hints */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex justify-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <RotateCcw className="w-3 h-3" />
                <span>Drag to rotate</span>
              </div>
              <div className="flex items-center gap-1">
                <ZoomIn className="w-3 h-3" />
                <span>Pinch to zoom</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Current Step Instructions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 mb-8">
              <h3 className="text-lg mb-3 text-primary">
                {buildingSteps[currentStep]?.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {buildingSteps[currentStep]?.instruction}
              </p>
              
              <div className="space-y-2">
                <div className="text-sm">Materials needed:</div>
                {buildingSteps[currentStep]?.materials.map((material, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <div className="text-lg">
                      {buildingSteps[currentStep]?.materialIcon}
                    </div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">{material}</span>
                      <div className="text-xs text-muted-foreground">
                        {material === 'Reclaimed Metal Alloy' && 'High-strength recycled framework material'}
                        {material === 'Recycled Plastic Composite' && 'Lightweight durable component housing'}
                        {material === 'Ceramic Insulation' && 'Advanced thermal protection layer'}
                        {material === 'Glass Fiber Reinforcement' && 'Conductive system integration'}
                        {material === 'All Components' && 'Complete assembly verification'}
                      </div>
                    </div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            className="flex-1" 
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>
          <Button 
            className="flex-1" 
            onClick={nextStep}
          >
            {currentStep === buildingSteps.length - 1 ? 'Complete' : 'Next'}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>        
      </div>
    </motion.div>
  );
}
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Box, RotateCcw, ZoomIn, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const materials = [
  {
    id: 'recycled-plastic',
    name: 'Recycled Plastic Composite',
    type: 'Polymer',
    strength: '85 MPa',
    density: '1.2 g/cm³',
    description: 'High-strength plastic composite created from processed waste containers and packaging materials.',
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1642631171488-23d631eba638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwcmVjeWNsaW5nJTIwbWF0ZXJpYWxzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTkzNDM3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Non-Metabolic Waste Categories',
      url: 'https://ntrs.nasa.gov/citations/20190030470',
      description: 'NASA classification of plastic waste streams and processing requirements'
    }
  },
  {
    id: 'metal-alloy',
    name: 'Reclaimed Metal Alloy',
    type: 'Metal',
    strength: '420 MPa',
    density: '7.8 g/cm³',
    description: 'Durable metal alloy processed from electronic waste and structural components.',
    color: 'bg-gray-500',
    image: 'https://images.unsplash.com/photo-1731317734838-12da6c9a6139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGFsbG95JTIwbWF0ZXJpYWxzJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NTkzNDM3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Waste Materials Recycling for In-Space Manufacturing',
      url: 'https://ntrs.nasa.gov/citations/20200001234',
      description: 'NASA research on metal recycling processes for space applications'
    }
  },
  {
    id: 'ceramic-composite',
    name: 'Ceramic Insulation',
    type: 'Ceramic',
    strength: '180 MPa',
    density: '2.4 g/cm³',
    description: 'Heat-resistant ceramic material perfect for Mars habitat insulation systems.',
    color: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1728808668131-76d40d112271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwaW5zdWxhdGlvbiUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NTkzNDM3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Mars Facts - Atmospheric Conditions',
      url: 'https://mars.nasa.gov/all-about-mars/facts/',
      description: 'NASA data on Mars thermal environment requiring ceramic insulation'
    }
  },
  {
    id: 'glass-fiber',
    name: 'Glass Fiber Reinforcement',
    type: 'Composite',
    strength: '3400 MPa',
    density: '2.5 g/cm³',
    description: 'Ultra-strong glass fibers extracted from waste optical equipment and displays.',
    color: 'bg-green-500',
    image: 'https://images.unsplash.com/photo-1624523841342-c201169f4940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGZpYmVyJTIwY29tcG9zaXRlJTIwbWF0ZXJpYWxzfGVufDF8fHx8MTc1OTM0Mzc5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    nasaReference: {
      title: 'Dual Use of Packaging on the Moon',
      url: 'https://ntrs.nasa.gov/citations/20200002906',
      description: 'NASA research on glass fiber applications in space construction'
    }
  }
];

interface MaterialsPageProps {}

export function MaterialsPage({}: MaterialsPageProps) {
  const [selectedMaterial, setSelectedMaterial] = useState<typeof materials[0] | null>(null);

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
          <h1 className="text-2xl mb-4 text-primary">Materials Library</h1>
          <p className="text-muted-foreground">
            Explore recyclable materials with interactive 3D models
          </p>
        </motion.div>

        {/* Materials Grid */}
        <div className="space-y-4">
          {materials.map((material, index) => (
            <motion.div
              key={material.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
            >
              <Card 
                className="p-4 cursor-pointer hover:bg-accent/50 transition-all duration-300 hover:scale-105 futuristic-border glow-accent"
                onClick={() => setSelectedMaterial(material)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl relative overflow-hidden futuristic-border">
                    <ImageWithFallback
                      src={material.image}
                      alt={material.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">{material.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{material.type}</p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>{material.strength}</span>
                      <span>{material.density}</span>
                    </div>
                  </div>
                  <div className="text-primary">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Material Detail Modal */}
        <AnimatePresence>
          {selectedMaterial && (
            <Dialog open={!!selectedMaterial} onOpenChange={() => setSelectedMaterial(null)}>
              <DialogContent className="max-w-sm mx-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl text-primary">
                    {selectedMaterial.name}
                  </DialogTitle>
                  <DialogDescription>
                    Detailed view of {selectedMaterial.name} material properties and specifications.
                  </DialogDescription>
                </DialogHeader>
                
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* 3D Model Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-muted to-accent rounded-xl overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div 
                        className="w-32 h-32 rounded-xl overflow-hidden shadow-2xl glow-primary"
                        animate={{ rotateY: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <ImageWithFallback
                          src={selectedMaterial.image}
                          alt={`${selectedMaterial.name} material sample`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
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
                  </div>

                  {/* Material Properties */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Tensile Strength</div>
                        <div className="text-sm">{selectedMaterial.strength}</div>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Density</div>
                        <div className="text-sm">{selectedMaterial.density}</div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-2">Description</div>
                      <p className="text-sm">{selectedMaterial.description}</p>
                    </div>

                    {/* NASA Reference */}
                    {selectedMaterial.nasaReference && (
                      <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                        <div className="text-xs text-primary font-medium mb-2 flex items-center gap-1">
                          <span>🔗</span>
                          NASA Research Reference
                        </div>
                        <a 
                          href={selectedMaterial.nasaReference.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-primary hover:text-primary/80 underline block mb-1"
                        >
                          {selectedMaterial.nasaReference.title}
                        </a>
                        <p className="text-xs text-muted-foreground">{selectedMaterial.nasaReference.description}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
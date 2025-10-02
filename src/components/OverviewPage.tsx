import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Recycle, Zap, Cpu, Users, ChevronRight, Play, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const systemFeatures = [
  {
    icon: Recycle,
    title: 'Advanced Recycling',
    description: 'Transform inorganic waste into valuable construction materials using Mars-adapted technology.',
    details: {
      efficiency: '94%',
      materials: ['Plastics', 'Metals', 'Ceramics', 'Glass Fiber'],
      output: '2.3 tons/day',
      energyUse: '45 kWh/ton',
      nasaReference: {
        title: 'Non-Metabolic Waste Categories',
        url: 'https://ntrs.nasa.gov/citations/20190030470',
        description: 'NASA Technical Report on waste stream classifications and material compositions'
      }
    }
  },
  {
    icon: Zap,
    title: 'Energy Efficient',
    description: 'Solar-powered processing units designed for the Martian environment with minimal energy waste.',
    details: {
      efficiency: '87%',
      solarPanels: '12 high-efficiency panels',
      storage: '150 kWh battery capacity',
      backup: 'Nuclear RTG for dust storms',
      nasaReference: {
        title: 'Mars Facts - Atmospheric Conditions',
        url: 'https://mars.nasa.gov/all-about-mars/facts/',
        description: 'Official NASA data on Mars atmospheric conditions affecting solar power generation'
      }
    }
  },
  {
    icon: Cpu,
    title: 'AI-Powered Sorting',
    description: 'Intelligent material identification and sorting system for optimal recycling efficiency.',
    details: {
      efficiency: '99.2%',
      speed: '500 items/minute',
      accuracy: '99.8% classification',
      learning: 'Continuous improvement ML',
      nasaReference: {
        title: 'Waste Management Options for Long-Duration Missions',
        url: 'https://ntrs.nasa.gov/citations/20190001707',
        description: 'NASA study on waste categorization and management strategies for extended space missions'
      }
    }
  },
  {
    icon: Users,
    title: 'Mission Support',
    description: 'Essential infrastructure for long-term Mars missions and colony sustainability.',
    details: {
      efficiency: '100%',
      capacity: 'Up to 100 crew members',
      automation: '95% autonomous operation',
      maintenance: 'Monthly crew checks',
      nasaReference: {
        title: 'Waste Materials Recycling for In-Space Manufacturing',
        url: 'https://ntrs.nasa.gov/citations/20200001234',
        description: 'NASA research on current in-space manufacturing capabilities and identified gaps'
      }
    }
  }
];



interface OverviewPageProps {
  onNavigate?: (page: string, projectId?: string) => void;
}

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [selectedFeature, setSelectedFeature] = useState<typeof systemFeatures[0] | null>(null);
  const [expandedProblem, setExpandedProblem] = useState(false);
  const [expandedSolution, setExpandedSolution] = useState(false);
  return (
    <>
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
            <h1 className="text-2xl mb-4 text-primary futuristic-font neon-text">Our Mars Recycling System</h1>
          <p className="text-muted-foreground">
              Revolutionary technology designed for sustainable waste management on Mars
          </p>
        </motion.div>

          {/* Hero Image with Interactive Overlay */}
        <motion.div 
            className="relative h-48 rounded-xl overflow-hidden mb-8 group cursor-pointer"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
            onClick={() => onNavigate?.('demo')}
        >
          <ImageWithFallback
              src="https://images.unsplash.com/photo-1657344956545-8f49e1b1f661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGhhYml0YXQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1OTM0Mjc4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Space habitat technology"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            <motion.div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <div className="bg-primary/90 text-white px-4 py-2 rounded-full flex items-center gap-2">
                <Play className="w-4 h-4" />
                <span className="text-sm font-medium">Try Interactive Demo</span>
                </div>
            </motion.div>
          </motion.div>


          {/* Problem & Solution - Enhanced */}
        <motion.div
            className="space-y-4 mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="p-4 border-destructive/20 bg-destructive/5 futuristic-border cursor-pointer"
                  onClick={() => setExpandedProblem(!expandedProblem)}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg text-destructive">The Challenge</h3>
                <motion.div
                  animate={{ rotate: expandedProblem ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="w-5 h-5 text-destructive" />
                </motion.div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Mars missions generate significant inorganic waste with limited disposal options.
              </p>
              <AnimatePresence>
                {expandedProblem && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2">
                      <div className="text-xs text-muted-foreground">
                        <strong>Key Issues:</strong>
                      </div>
                       <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                         <li>• 2.5 tons of waste per crew member per year</li>
                         <li>• No traditional disposal methods available</li>
                         <li>• Limited storage capacity on spacecraft</li>
                         <li>• High cost of waste transport to Earth</li>
                       </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            <Card className="p-4 border-primary/20 bg-primary/5 futuristic-border glow-primary cursor-pointer"
                  onClick={() => setExpandedSolution(!expandedSolution)}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg text-primary">Our Solution</h3>
                <motion.div
                  animate={{ rotate: expandedSolution ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="w-5 h-5 text-primary" />
                </motion.div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                The CIRRUS system converts waste into construction materials.
              </p>
              <AnimatePresence>
                {expandedSolution && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2">
                      <div className="text-xs text-muted-foreground">
                        <strong>Key Benefits:</strong>
                      </div>
                       <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                         <li>• 94% waste reduction through recycling</li>
                         <li>• Creates valuable construction materials</li>
                         <li>• Reduces dependency on Earth supplies</li>
                         <li>• Enables sustainable Mars colonization</li>
                       </ul>
            </div>
                  </motion.div>
                )}
              </AnimatePresence>
          </Card>
        </motion.div>


          {/* Interactive Features */}
            <div className="space-y-4">
            <h3 className="text-lg futuristic-font">System Features</h3>
            {systemFeatures.map((feature, index) => (
                <motion.div 
                key={feature.title}
                initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
              >
                <Card 
                  className="p-4 hover:bg-accent/50 transition-colors futuristic-border glow-secondary cursor-pointer"
                  onClick={() => setSelectedFeature(feature)}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="mb-2">{feature.title}</h4>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                      <div className="mt-2 text-xs text-primary">
                        Efficiency: {feature.details.efficiency}
                      </div>
                    </div>
                  </div>
                </Card>
                </motion.div>
              ))}
            </div>

      </div>
    </motion.div>

      {/* Custom Centered Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedFeature(null)}
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative bg-background futuristic-border glow-primary max-w-md w-full rounded-lg border p-6 shadow-lg"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <selectedFeature.icon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">{selectedFeature.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground">{selectedFeature.description}</p>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selectedFeature.details.efficiency}</div>
                  <div className="text-xs text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold">{
                    selectedFeature.details.output || 
                    selectedFeature.details.speed || 
                    selectedFeature.details.capacity || 
                    selectedFeature.details.solarPanels
                  }</div>
                  <div className="text-xs text-muted-foreground">
                    {selectedFeature.details.output ? 'Output' :
                     selectedFeature.details.speed ? 'Speed' :
                     selectedFeature.details.capacity ? 'Capacity' : 'Solar Panels'}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Technical Specifications:</h4>
                  <div className="text-sm text-muted-foreground space-y-2">
                    {Object.entries(selectedFeature.details).map(([key, value]) => {
                      if (key === 'nasaReference') return null;
                      return (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim().replace(/\b\w/g, l => l.toUpperCase())}:</span>
                          <span>{Array.isArray(value) ? (value as string[]).join(', ') : String(value)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* NASA Reference Section */}
                {selectedFeature.details.nasaReference && (
                  <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="text-xs text-primary font-medium mb-2 flex items-center gap-1">
                      <span>🔗</span>
                      NASA Research Reference
                    </div>
                    <a 
                      href={selectedFeature.details.nasaReference.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:text-primary/80 underline block mb-1"
                    >
                      {selectedFeature.details.nasaReference.title}
                    </a>
                    <p className="text-xs text-muted-foreground">{selectedFeature.details.nasaReference.description}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
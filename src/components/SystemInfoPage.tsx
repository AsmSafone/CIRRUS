import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { TrendingUp, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CircularProgress } from './charts/CircularProgress';
import { AnimatedBar } from './charts/AnimatedBar';

const dashboardData = [
  {
    title: 'Waste Levels',
    value: '68%',
    progress: 68,
    icon: AlertTriangle,
    color: 'text-yellow-500',
    description: 'Current storage capacity'
  },
  {
    title: 'Recycling Rate',
    value: '94%',
    progress: 94,
    icon: CheckCircle,
    color: 'text-green-500',
    description: 'Materials successfully processed'
  },
  {
    title: 'Energy Usage',
    value: '45%',
    progress: 45,
    icon: Zap,
    color: 'text-blue-500',
    description: 'Solar power consumption'
  },
  {
    title: 'Production Rate',
    value: '87%',
    progress: 87,
    icon: TrendingUp,
    color: 'text-primary',
    description: 'Construction materials output'
  }
];

const recentActivity = [
  { time: '14:32', event: 'Plastic waste batch processed', status: 'completed' },
  { time: '13:15', event: 'Metal sorting cycle initiated', status: 'in-progress' },
  { time: '12:08', event: 'Solar panel materials extracted', status: 'completed' },
  { time: '11:45', event: 'System maintenance scheduled', status: 'pending' }
];

export function SystemInfoPage() {
  return (
    <motion.div 
      className="min-h-screen bg-background pt-20 pb-8"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="px-4 max-w-md mx-auto">

        {/* Status Banner */}
        <motion.div 
          className="relative h-32 rounded-xl overflow-hidden mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1752959828455-7bdeb06198b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGFzaGJvYXJkJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkzNDI3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Futuristic dashboard"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-xl mb-1 text-primary">System Online</h3>
              <p className="text-sm text-muted-foreground">All modules operational</p>
            </div>
          </div>
        </motion.div>

        {/* Dashboard Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {dashboardData.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
            >
              <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer futuristic-border glow-secondary">
                <div className="text-center mb-3">
                  <CircularProgress 
                    value={metric.progress} 
                    size={60}
                    color={metric.color.includes('yellow') ? '#eab308' : 
                          metric.color.includes('green') ? '#22c55e' :
                          metric.color.includes('blue') ? '#3b82f6' : '#ff6b35'}
                  />
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <metric.icon className={`w-4 h-4 ${metric.color}`} />
                    <div className="text-lg font-mono">{metric.value}</div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">{metric.title}</div>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* System Performance Bars */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mb-8"
        >
          <Card className="p-6 futuristic-border glow-accent">
            <h3 className="text-lg mb-4 futuristic-font">System Performance</h3>
            <div className="space-y-4">
              <AnimatedBar 
                value={94} 
                label="Processing Efficiency" 
                color="#22c55e"
                height={24}
              />
              <AnimatedBar 
                value={68} 
                label="Storage Utilization" 
                color="#eab308"
                height={24}
              />
              <AnimatedBar 
                value={87} 
                label="Output Quality" 
                color="#3b82f6"
                height={24}
              />
              <AnimatedBar 
                value={45} 
                label="Energy Consumption" 
                color="#ff6b35"
                height={24}
              />
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <h3 className="text-lg futuristic-font mb-4">Recent Activity</h3>
          <Card className="p-4 futuristic-border glow-primary">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/30 transition-colors"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.3 }}
                >
                  <div className="text-xs text-muted-foreground mt-1 w-12 font-mono">
                    {activity.time}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.event}</p>
                    <div className={`text-xs mt-1 flex items-center gap-1 ${
                      activity.status === 'completed' ? 'text-green-500' :
                      activity.status === 'in-progress' ? 'text-yellow-500' :
                      'text-muted-foreground'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        activity.status === 'completed' ? 'bg-green-500' :
                        activity.status === 'in-progress' ? 'bg-yellow-500 animate-pulse' :
                        'bg-muted-foreground'
                      }`} />
                      {activity.status === 'completed' ? 'Complete' :
                       activity.status === 'in-progress' ? 'Processing' :
                       'Pending'}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
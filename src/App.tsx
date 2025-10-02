import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { SystemInfoPage } from './components/SystemInfoPage';
import { OverviewPage } from './components/OverviewPage';
import { MaterialsPage } from './components/MaterialsPage';
import { ConstructionPage } from './components/ConstructionPage';
import { InteractiveDemoPage } from './components/InteractiveDemoPage';

type PageType = 'home' | 'system-info' | 'overview' | 'materials' | 'construction' | 'demo';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>();

  const handleNavigate = (page: string, projectId?: string) => {
    setCurrentPage(page as PageType);
    if (projectId) {
      setSelectedProjectId(projectId);
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'system-info':
        return <SystemInfoPage />;
      case 'overview':
        return <OverviewPage onNavigate={handleNavigate} />;
      case 'materials':
        return <MaterialsPage />;
      case 'construction':
        return <ConstructionPage onNavigate={handleNavigate} />;
      case 'demo':
        return <InteractiveDemoPage projectId={selectedProjectId} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen space-bg grid-pattern text-foreground relative overflow-hidden">
      {/* Space particles background */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      <Navigation 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        showBack={currentPage !== 'home'}
      />
      
      <AnimatePresence mode="wait">
        <div key={currentPage} className="relative z-10">
          {renderCurrentPage()}
        </div>
      </AnimatePresence>
    </div>
  );
}
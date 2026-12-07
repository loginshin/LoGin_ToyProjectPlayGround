import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const Layout: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex justify-center bg-paper-200 dark:bg-blackboard-light">
      <div className="w-full max-w-md bg-paper-50 dark:bg-blackboard shadow-2xl flex flex-col min-h-screen relative border-x-2 border-pencil/10 dark:border-chalk/10">
        {/* Notebook Header */}
        <header className="sticky top-0 bg-paper-50/90 dark:bg-blackboard/90 backdrop-blur-sm border-b-2 border-pencil dark:border-chalk p-4 flex justify-between items-center z-10 transition-colors duration-300">
          <Link to="/" className="text-4xl font-black text-pencil dark:text-chalk tracking-widest font-sketch hover:text-highlight-orange transition-colors">
            FOODIARY
          </Link>
          <div className="flex gap-2">
             {/* Sketchy Notification Bell */}
             <div className="w-10 h-10 rounded-full border-2 border-pencil dark:border-chalk flex items-center justify-center cursor-pointer hover:shadow-sketch-hover transition-shadow bg-paper-100 dark:bg-blackboard-light">
                <span className="text-xl filter grayscale contrast-200">🔔</span>
             </div>
          </div>
        </header>
        
        {/* Main Content Area - Paper Texture Background */}
        <main className="flex-1 overflow-y-auto pb-24 px-4 pt-6 bg-paper-pattern flex flex-col items-center">
          <div className="w-full">
            <Outlet />
          </div>
        </main>

        {/* Sketchy Bottom Nav */}
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] bg-paper-50 dark:bg-blackboard border-2 border-pencil dark:border-chalk rounded-full shadow-sketch dark:shadow-sketch-white flex justify-around items-center py-3 z-20 px-6">
          <Link to="/" className={`flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 ${isActive('/') ? 'text-highlight-orange scale-110' : 'text-pencil/50 dark:text-chalk/50'}`}>
            <span className="text-2xl filter drop-shadow-sm">🏠</span>
            <span className="text-lg font-bold font-sketch">Home</span>
          </Link>
          <Link to="/write" className={`flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 ${isActive('/write') ? 'text-highlight-orange scale-110' : 'text-pencil/50 dark:text-chalk/50'}`}>
            <span className="text-2xl filter drop-shadow-sm">✍️</span>
            <span className="text-lg font-bold font-sketch">Write</span>
          </Link>
          <Link to="/map" className={`flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 ${isActive('/map') ? 'text-highlight-orange scale-110' : 'text-pencil/50 dark:text-chalk/50'}`}>
            <span className="text-2xl filter drop-shadow-sm">📍</span>
            <span className="text-lg font-bold font-sketch">Map</span>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Layout;

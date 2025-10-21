import React from 'react';
import { MadeWithDyad } from '@/components/made-with-dyad';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white-clean to-blue-sky/20">
      <main className="flex-grow">
        {children}
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default MainLayout;
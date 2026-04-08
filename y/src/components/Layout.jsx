import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const Layout = ({ children }) => {
  return (
    <div className="flex h-screen relative overflow-hidden bg-transparent">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10 w-full">
        <Navbar />
        <main className="flex-1 overflow-y-auto px-6 py-8 md:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
};


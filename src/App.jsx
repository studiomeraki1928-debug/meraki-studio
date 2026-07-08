import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Works from './components/Works';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <nav className="glass-nav fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold font-outfit flex items-center gap-1">
          Lilac<span className="text-sm font-normal text-muted mt-2">flow</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>
      <main>
        <Hero />
        <Services />
        <Works />
        <Contact />
      </main>
      <footer className="py-8 text-center text-sm text-muted border-t border-white/10 mt-20">
        © 2026 Lilac. All rights reserved.
      </footer>
    </div>
  );
}
export default App;

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const compDir = path.join(srcDir, 'components');
if (!fs.existsSync(compDir)) fs.mkdirSync(compDir, { recursive: true });

const indexCss = 
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;800&display=swap');
:root {
  --bg-color: #3b0918;
  --text-main: #e8dcc4;
  --text-muted: #a39171;
  --accent: #d8c4ac;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background-color: var(--bg-color);
  color: var(--text-main);
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4, h5, h6 { font-family: 'Outfit', sans-serif; }
.glass-nav {
  background: rgba(59, 9, 24, 0.7);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.btn-primary {
  background: var(--text-main);
  color: var(--bg-color);
  padding: 12px 24px;
  border-radius: 30px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-primary:hover { opacity: 0.9; transform: scale(1.05); }
.hero-video { width: 100%; height: 600px; border-radius: 20px; object-fit: cover; }
.blur-bg { filter: blur(8px); transition: filter 0.3s ease; }
.work-card:hover .blur-bg { filter: blur(0px); }
.contact-input {
  width: 100%; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1);
  padding: 15px; border-radius: 10px; color: white; margin-bottom: 15px; font-family: inherit;
}
;

const appJsx = 
import React from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import Services from './components/Services';
import Works from './components/Works';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <nav className="glass-nav fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center">
        <div className="text-xl font-bold font-outfit flex items-center gap-1">
          Lilac<span className="text-sm font-normal text-muted">flow</span>
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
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
;

const heroJsx = 
import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="pt-40 px-8 max-w-7xl mx-auto min-h-screen flex flex-col items-center text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8"
      >
        We Craft Digital Experiences that Connect.
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
        className="text-xl text-muted max-w-2xl mb-12"
      >
        Lilac is a creative web studio crafting fast, responsive, and thoughtfully designed digital products and websites.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
        className="w-full max-w-5xl rounded-3xl overflow-hidden mt-10 relative shadow-2xl"
      >
        <iframe 
          width="100%" 
          height="600" 
          src="https://www.youtube.com/embed/sJGVcb5fn2c?autoplay=1&mute=1&loop=1&controls=0" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="pointer-events-none"
        ></iframe>
      </motion.div>
    </section>
  );
}
;

const servicesJsx = 
import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { id: 1, name: 'Web Designing', img: 'https://images.unsplash.com/photo-1507238692062-8a0cb44ce74f?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'AI Agents', img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Art Direction', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Branding', img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80' }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
        <h2 className="text-6xl font-bold">Services <span className="text-2xl align-top text-muted">(4)</span></h2>
      </div>
      <div className="flex flex-col w-full">
        {services.map((srv, idx) => (
          <motion.div 
            key={srv.id}
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
            className="group relative flex justify-between items-center py-8 border-b border-white/10 cursor-default"
          >
            <span className="text-xl text-muted">0{srv.id}</span>
            <h3 className="text-4xl font-semibold z-10">{srv.name}</h3>
            
            {/* Hover Image Reveal */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl overflow-hidden z-0 shadow-2xl">
              <img src={srv.img} alt={srv.name} className="w-full h-full object-cover" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
;

const worksJsx = 
import React from 'react';
import { motion } from 'framer-motion';

const works = [
  { id: 1, title: 'Uran Cave', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', link: '#' },
  { id: 2, title: 'Matte Latte', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80', link: '#' },
  { id: 3, title: 'Cafenza', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', link: 'https://lilac3.netlify.app/' }
];

export default function Works() {
  return (
    <section id="work" className="py-32 px-8 max-w-7xl mx-auto">
      <h2 className="text-6xl font-bold mb-16 border-b border-white/10 pb-8">Featured Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {works.map((wk, idx) => (
          <motion.div 
            key={wk.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 }}
            className={\work-card relative rounded-3xl overflow-hidden cursor-pointer \\}
            onClick={() => window.location.href = wk.link}
          >
            <img src={wk.img} alt={wk.title} className="absolute inset-0 w-full h-full object-cover blur-bg transform scale-105 transition-all duration-700 hover:scale-100 hover:blur-none" />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-between p-8 pointer-events-none">
              <div className="flex justify-between items-start text-sm font-medium">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">{wk.date}</span>
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">{wk.duration}</span>
              </div>
              <h3 className="text-4xl font-bold text-white drop-shadow-md">{wk.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
;

const contactJsx = 
import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 relative">
      <div className="md:w-1/2 flex flex-col justify-center">
        {/* Large aesthetic text filling the top left space */}
        <motion.h2 
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="text-[120px] md:text-[180px] font-black leading-none opacity-10 absolute -top-20 left-0 pointer-events-none select-none tracking-tighter"
        >
          LILAC
        </motion.h2>
        
        <h2 className="text-5xl font-bold mb-8 relative z-10">Let's work together</h2>
        
        <div className="flex flex-col gap-6 relative z-10">
          <a href="mailto:studiomeraki1928@gmail.com" className="text-2xl hover:text-white transition-colors text-muted border-b border-white/10 pb-4 inline-block w-max">
            studiomeraki1928@gmail.com
          </a>
          <a href="tel:8074468883" className="text-xl hover:text-white transition-colors text-muted inline-block w-max">
            +91 8074468883
          </a>
        </div>
      </div>
      
      <div className="md:w-1/2 relative z-10">
        <form className="bg-black/20 p-8 rounded-3xl backdrop-blur-sm border border-white/5">
          <input type="text" placeholder="Name" className="contact-input" required />
          <input type="tel" placeholder="Mobile Number" className="contact-input" required />
          <input type="email" placeholder="Email" className="contact-input" required />
          
          <select className="contact-input appearance-none" required defaultValue="">
            <option value="" disabled>Select a Service</option>
            <option value="Web Designing">Web Designing</option>
            <option value="AI Agents">AI Agents</option>
            <option value="Art Direction">Art Direction</option>
            <option value="Branding">Branding</option>
          </select>
          
          <textarea placeholder="Requirements (optional)" rows="4" className="contact-input resize-none"></textarea>
          
          <button type="button" onClick={() => window.location.href='tel:8074468883'} className="btn-primary w-full mt-4 flex items-center justify-center gap-2 text-lg">
            Send Message
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </form>
      </div>
    </section>
  );
}
;

fs.writeFileSync(path.join(srcDir, 'index.css'), indexCss);
fs.writeFileSync(path.join(srcDir, 'App.jsx'), appJsx);
fs.writeFileSync(path.join(compDir, 'Hero.jsx'), heroJsx);
fs.writeFileSync(path.join(compDir, 'Services.jsx'), servicesJsx);
fs.writeFileSync(path.join(compDir, 'Works.jsx'), worksJsx);
fs.writeFileSync(path.join(compDir, 'Contact.jsx'), contactJsx);

console.log("React application files generated successfully!");

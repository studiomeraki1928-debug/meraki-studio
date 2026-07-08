import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { id: 1, name: 'Web Designing', img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'AI Agents', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Art Direction', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Branding', img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80' }
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10 md:mb-16 border-b border-white/10 pb-4 md:pb-8">
        <h2 className="text-4xl md:text-6xl font-bold font-outfit">Services <span className="text-xl md:text-2xl align-top text-muted">(4)</span></h2>
      </div>
      <div className="flex flex-col w-full">
        {services.map((srv, idx) => (
          <motion.div 
            key={srv.id}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative flex flex-col md:flex-row md:justify-between md:items-center py-6 md:py-8 border-b border-white/10 cursor-default"
          >
            <span className="text-lg md:text-xl text-muted mb-2 md:mb-0">0{srv.id}</span>
            <h3 className="text-3xl md:text-4xl font-semibold z-10 font-outfit">{srv.name}</h3>
            
            {/* Hover Image Reveal (Hidden on small mobile for UX, visible on md+) */}
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl overflow-hidden z-0 shadow-2xl">
              <img src={srv.img} alt={srv.name} className="w-full h-full object-cover" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

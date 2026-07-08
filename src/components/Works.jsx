import React from 'react';
import { motion } from 'framer-motion';

const works = [
  { id: 1, title: 'Uran Cave', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', link: '#' },
  { id: 2, title: 'Matte Latte', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80', link: '#' },
  { id: 3, title: 'Cafenza', date: '2026', duration: '10-15 days', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', link: 'https://lilac3.netlify.app/' }
];

export default function Works() {
  return (
    <section id="work" className="py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-bold mb-10 md:mb-16 border-b border-white/10 pb-4 md:pb-8 font-outfit">Featured Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {works.map((wk, idx) => (
          <motion.div 
            key={wk.id}
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={"work-card relative rounded-3xl overflow-hidden cursor-pointer " + (idx === 2 ? 'md:col-span-2 h-[400px] md:h-[500px]' : 'h-[400px]')}
            onClick={() => { if(wk.link !== '#') window.location.href = wk.link; }}
          >
            <img src={wk.img} alt={wk.title} className="absolute inset-0 w-full h-full object-cover blur-bg transform scale-105 transition-all duration-700 hover:scale-100 hover:blur-none" />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-between p-6 md:p-8 pointer-events-none transition-colors duration-500 hover:bg-black/10">
              <div className="flex justify-between items-start text-xs md:text-sm font-medium">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">{wk.date}</span>
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">{wk.duration}</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white drop-shadow-md font-outfit">{wk.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

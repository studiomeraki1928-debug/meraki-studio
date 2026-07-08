import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="pt-32 md:pt-40 px-4 md:px-8 max-w-7xl mx-auto min-h-screen flex flex-col items-center text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 font-outfit"
      >
        We Craft Digital Experiences that Connect.
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-xl text-muted max-w-2xl mb-12"
      >
        Lilac is a creative web studio crafting fast, responsive, and thoughtfully designed digital products and websites.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
        className="w-full max-w-5xl rounded-[2rem] overflow-hidden mt-6 md:mt-10 relative shadow-2xl bg-black/20 aspect-video md:aspect-auto md:h-[600px]"
      >
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/sJGVcb5fn2c?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        ></iframe>
      </motion.div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative overflow-hidden">
      <div className="lg:w-1/2 flex flex-col justify-center relative">
        {/* Large aesthetic LILAC text filling the top left space */}
        <motion.h2 
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-[100px] sm:text-[140px] md:text-[180px] font-black leading-none opacity-10 absolute -top-10 -left-4 md:-top-20 md:-left-10 pointer-events-none select-none tracking-tighter z-0"
        >
          LILAC
        </motion.h2>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 font-outfit">Let's work together</h2>
        
        <div className="flex flex-col gap-6 relative z-10">
          <a href="mailto:studiomeraki1928@gmail.com" className="text-lg md:text-2xl hover:text-white transition-colors text-muted border-b border-white/10 pb-4 inline-block w-max">
            studiomeraki1928@gmail.com
          </a>
          <a href="tel:8074468883" className="text-lg md:text-xl hover:text-white transition-colors text-muted inline-block w-max">
            +91 8074468883
          </a>
        </div>
      </div>
      
      <div className="lg:w-1/2 relative z-10 w-full mt-10 lg:mt-0">
        <motion.form 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="bg-black/20 p-6 md:p-8 rounded-[2rem] backdrop-blur-sm border border-white/5 w-full"
        >
          <input type="text" placeholder="Name" className="contact-input text-sm md:text-base" required />
          <input type="tel" placeholder="Mobile Number" className="contact-input text-sm md:text-base" required />
          <input type="email" placeholder="Email" className="contact-input text-sm md:text-base" required />
          
          <select className="contact-input appearance-none text-sm md:text-base text-white/70" required defaultValue="">
            <option value="" disabled>Select a Service</option>
            <option value="Web Designing">Web Designing</option>
            <option value="AI Agents">AI Agents</option>
            <option value="Art Direction">Art Direction</option>
            <option value="Branding">Branding</option>
          </select>
          
          <textarea placeholder="Requirements (optional)" rows="4" className="contact-input resize-none text-sm md:text-base"></textarea>
          
          <button type="button" onClick={() => window.location.href='tel:8074468883'} className="btn-primary w-full mt-4 flex items-center justify-center gap-2 text-base md:text-lg">
            Send Message
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </motion.form>
      </div>
    </section>
  );
}

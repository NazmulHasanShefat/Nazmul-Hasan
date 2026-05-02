"use client";

import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="py-24 px-8">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[1200px] mx-auto bg-primary rounded-[48px] p-16 text-center relative overflow-hidden shadow-2xl shadow-primary/20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400/30 via-transparent to-transparent"></div>
        
        <h2 className="font-headline text-5xl font-bold text-white relative z-10 leading-tight">
          Have a world-changing project?
        </h2>
        <p className="font-body text-xl text-white/80 mt-6 max-w-2xl mx-auto relative z-10">
          Let's combine my design expertise with your vision to create something truly remarkable.
        </p>
        
        <div className="mt-12 flex justify-center relative z-10">
          <button className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-2xl active:scale-95">
            Schedule a Strategy Call
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;

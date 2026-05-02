"use client";

import { motion } from "framer-motion";
import { TrendingUp, Zap } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative pt-48 pb-32 overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-8 relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8 row-start-2 md:row-start-1"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-variant/50 border border-outline/30 text-primary font-semibold text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </div>

          <h1 className="font-headline text-3xl lg:text-6xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tighter">
            Building Scalable MERN Stack Solutions.
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
              MERN Stack
            </span>{" "}
            Solutions.
          </h1>

          <p className="font-body text-xl text-on-surface-variant max-w-lg leading-relaxed">
            {
              "I'm a passionate MERN Stack Developer specializing in building high-performance web applications using Next.js, React, and Node.js. I transform complex requirements into seamless, user-centric digital experiences."
            }
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all active:scale-95 cursor-pointer">
              {"View Project's"}
            </button>
            <button className="bg-surface text-white px-8 py-4 rounded-xl font-bold text-lg border border-outline/30 hover:bg-surface-variant transition-all active:scale-95">
              Contact
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative justify-self-center lg:justify-self-end"
        >
          <div className="relative z-10 w-72 h-72 md:w-[420px] md:h-[420px] yolo-blob overflow-hidden border-[12px] border-surface shadow-2xl animate-float bg-white">
            <Image
              src="/NazmulHasan.png"
              alt="Sifat Hasan"
              width={500}
              height={700}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-50 -top-6 -left-12 glass-card p-5 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <TrendingUp size={20} />
              </div>
              <div>
                <div className="text-white font-bold text-sm">
                  Design Strategy
                </div>
                <div className="text-on-surface-variant text-xs">
                  ROI Focused
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-4 -right-8 glass-card p-5 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                <Zap size={20} />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Performance</div>
                <div className="text-on-surface-variant text-xs">
                  Optimized Experiences
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-outline/20 py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-[1200px] mx-auto px-8 flex items-center justify-between">
        <div className="lg:text-2xl text-lg font-extrabold tracking-tighter text-white">
          Md Nazmul<span className="text-primary">.</span>Hasan
        </div>

        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="text-primary font-semibold">Home</a>
          <a href="#work" className="text-on-surface-variant hover:text-white transition-colors">Work</a>
          <a href="#skills" className="text-on-surface-variant hover:text-white transition-colors">Skills</a>
          <a href="#" className="text-on-surface-variant hover:text-white transition-colors">About</a>
          <a href="#" className="text-on-surface-variant hover:text-white transition-colors">Contact</a>
        </div>

        <button className="bg-primary cursor-pointer text-base text-white px-7 py-3 rounded-xl font-bold hover:bg-primary-container transition-all active:scale-95">
          {"Contact"}
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;

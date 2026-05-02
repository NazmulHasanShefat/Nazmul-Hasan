"use client";

import { motion } from "framer-motion";
import { Layout, Code2, Video } from "lucide-react";

const skillGroups = [
 
  {
    title: "Development",
    icon: Code2,
    skills: ["React / Next.js Expert", "Tailwind CSS Architecture", "TypeScript Integration", "Headless CMS (Contentful)"],
  },
  {
    title: "Motion & Graphics",
    icon: Video,
    skills: ["Framer Motion Animations", "Lottie Integration", "Brand Identity Design", "3D Assets (Spline)"],
  },
];

const Skills = () => {
  return (
    <section className="py-32" id="skills">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Abilities</span>
          <h2 className="font-headline text-5xl font-bold text-white mt-4">Technical Expertise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div 
              key={group.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[32px] glass-card group hover:bg-primary/5 transition-all border-outline/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                <group.icon size={32} />
              </div>
              <h4 className="font-headline text-2xl font-bold text-white mb-4">{group.title}</h4>
              <ul className="space-y-3 text-on-surface-variant font-medium">
                {group.skills.map(skill => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> 
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

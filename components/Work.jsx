"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Nexus Analytics Platform",
    description: "Reimagining data visualization for enterprise-level crypto asset management.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOlTjNrOsoeVAQgYE9VxJ_odF6fp0_6FyDwObV5oFDZZTUH9Q-YcBWH3-uNinWEmOYHZXU0T8tOHpqyX_e6P7d-RViSKPIW4yPsZAlivFsjrJ5vFjdU8vbAjnBNNj4l4HR3fxrGZz5fQ2aQFO3z9YYGcWdw_Bw-JRRkNcxCjbLKrvHn0uS-QhQn3JphCsRxlvEorA4NRdLKNau3nmkyUQ9g0xGCuhH0cEtXVKASaBiWRzwaJabPAAQZiJq4IMtoBJ1J87iTUYfD-I",
    tags: ["Web App", "Fintech"],
  },
  {
    id: 2,
    title: "Vera Luxury Boutique",
    description: "A seamless shopping experience for high-end lifestyle and travel essentials.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDs7OJyhJ0ZfLi5dKGVcrYesChIIxL08I9Rmo24WYiFlK6jmu_kFyR8-Plve2DkE9Keyb2RHD3Ayv0XclVKE_xpb1Zq1_jcaVF12A70e42EaPo0GZQE5n5jg4FmOb-Q3Rberw3vViLS-7nueIBNjUgiiAehvSdLxZ-Y3EbIw-vMD-bQCgyaJDfDNPADpi2frDaha9W5lhEMcqhPMI8Fg6VO8HXwOhaPtGAzoslEqNOoujnbPaqvToIo6ZnPwI2jcBh8OvpCQPO1BRA",
    tags: ["Web app", "E-Commerce"],
  },
];

const Work = () => {
  return (
    <section className="py-32 bg-surface/30" id="work">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Top projects</span>
            <h2 className="font-headline text-5xl font-bold text-white mt-4">Selected Works</h2>
            <p className="font-body text-lg text-on-surface-variant mt-4">A curated collection of digital products that solved real business challenges and delighted users.</p>
          </motion.div>
          
          <button className="group flex items-center gap-2 text-primary font-bold text-lg">
            Browse Full Archive 
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[32px] aspect-[4/3] bg-surface-variant mb-8 cursor-pointer">
                <Image
                  width={600}
                  height={800} 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                  <button className="bg-white text-background px-6 py-3 rounded-full font-bold flex items-center gap-2">
                    View Live link <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h3 className="font-headline text-3xl font-bold text-white mb-2 group-hover:text-primary transition-colors cursor-pointer">
                {project.title}
              </h3>
              <p className="text-on-surface-variant text-lg">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;

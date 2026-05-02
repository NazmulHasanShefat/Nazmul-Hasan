"use client";

const Footer = () => {
  return (
    <footer className="w-full py-16 border-t border-outline/10 bg-background">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-16">
          <div>
            <div className="text-3xl font-extrabold tracking-tighter text-white mb-4">
              Md Nazmul<span className="text-primary">.</span>Hasan
            </div>
            <p className="text-on-surface-variant max-w-xs text-lg">
              {"I'm a passionate MERN Stack Developer specializing in building high-performance web applications using Next.js, React, and Node.js. I transform complex requirements into seamless, user-centric digital experiences."}
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-bold">LinkedIn</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-bold">Dribbble</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-bold">Layers</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-bold">Read.cv</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-outline/5 text-sm text-on-surface-variant">
          <p>© {new Date().getFullYear()} Md Nazmul Hasan. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

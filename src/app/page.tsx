"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { GitBranch, Link, Layers, Mail } from "lucide-react";
import LoadingScreen from "@/components/loading-screen";
import FloatingNav from "@/components/floating-nav";
import { BackgroundPaths } from "@/components/background-paths";
import { GetStartedButton } from "@/components/ui/get-started-button";
import ButtonWithIcon from "@/components/ui/button-witn-icon";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";

const skills = [
  { name: "Python", category: "programming" },
  { name: "C++", category: "programming" },
  { name: "JavaScript", category: "programming" },
  { name: "Node.js", category: "programming" },
  { name: "Express.js", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "TensorFlow", category: "ai-ml" },
  { name: "Scikit-learn", category: "ai-ml" },
  { name: "Deep Learning", category: "ai-ml" },
  { name: "Computer Vision", category: "ai-ml" },
  { name: "MySQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "Docker", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "AWS", category: "cloud" },
  { name: "Power BI", category: "tools" },
];

const projects = [
  {
    title: "AI-Powered Document Q&A System",
    description: "Built a backend service using Node.js and Express with RAG pipeline using FAISS and LLM APIs for contextual querying. Containerized with Docker.",
    tags: ["Node.js", "Express", "FAISS", "LLM", "Docker"],
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Anemia Detection App",
    description: "CNN-based deep learning model using TensorFlow to detect anemia risk from medical images. Winner at Protothon Hackathon 2025.",
    tags: ["TensorFlow", "React Native", "CNN", "Deep Learning"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Stock Market Volatility Prediction",
    description: "Hybrid GNN + TCN model to forecast volatility across 200+ stocks with integrated sentiment analysis using FinBERT.",
    tags: ["Python", "GNN", "TCN", "FinBERT"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop&q=80",
  },
];

const socialLinks = [
  { icon: <Link className="w-4 h-4" />, href: "https://www.linkedin.com/in/kartik-balaji-1445a628b/", label: "LinkedIn" },
  { icon: <GitBranch className="w-4 h-4" />, href: "https://github.com/Kartik-Balaji", label: "GitHub" },
  { icon: <Mail className="w-4 h-4" />, href: "mailto:toxiifired@gmail.com", label: "Email" },
  { icon: <Layers className="w-4 h-4" />, href: "https://leetcode.com/u/Kartik_Balaji/", label: "LeetCode" },
];

function MagneticSection({ children, id }: { children: React.ReactNode; id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.5,
  });

  const y = useTransform(smoothScroll, [0, 1], [100, -100]);
  const opacity = useTransform(smoothScroll, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(smoothScroll, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ y, opacity, scale }}
      className="min-h-screen flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
}

function GlassButton({ children, onClick, className, href }: { 
  children: React.ReactNode; 
  onClick?: () => void;
  className?: string;
  href?: string;
}) {
  const content = (
    <motion.button
      onClick={onClick}
      className={`relative px-8 py-4 rounded-full font-semibold transition-all duration-300 overflow-hidden group ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }
  return content;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let isScrolling = false;
    let targetSection: Element | null = null;

    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) {
        e.preventDefault();
        return;
      }

      const sections = document.querySelectorAll('section[id]');
      const currentSection = Array.from(sections).find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= window.innerHeight / 2;
      });

      if (currentSection) {
        const direction = e.deltaY > 0 ? 1 : -1;
        const sectionArray = Array.from(sections);
        const currentIndex = sectionArray.indexOf(currentSection);
        const nextIndex = currentIndex + direction;

        if (nextIndex >= 0 && nextIndex < sectionArray.length) {
          e.preventDefault();
          isScrolling = true;
          targetSection = sectionArray[nextIndex];
          targetSection.scrollIntoView({ behavior: "smooth" });
          
          setTimeout(() => {
            isScrolling = false;
            targetSection = null;
          }, 800);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} duration={10000} />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        ref={containerRef}
        className="relative min-h-screen bg-black"
      >
        <FloatingNav />
        
        <main className="relative z-10">
          <BackgroundPaths />

          <MagneticSection id="about">
            <section className="min-h-screen flex items-center px-6 py-32">
              <div className="max-w-6xl mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="grid md:grid-cols-2 gap-12 items-center"
                >
                  <div className="relative order-2 md:order-1">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-900 p-2 border border-neutral-800">
                      <img
                        src="/profile.jpg"
                        alt="Kartik Balaji"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                  </div>
                  
                  <div className="order-1 md:order-2">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                      About Me
                    </h2>
                    <p className="text-neutral-400 text-lg mb-4 leading-relaxed">
                      I'm <span className="text-white font-semibold">Kartik Balaji</span>, a B.Tech CSE student at SRM Institute of Science and Technology with a CGPA of 9.81/10.
                    </p>
                    <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
                      Specializing in <span className="text-white">AI/ML</span>, <span className="text-white">Backend Development</span>, and <span className="text-white">Cloud Computing</span>. I build intelligent systems that transform data into actionable insights.
                    </p>
                    <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                      With experience as a Data Scientist Intern at Instamojo, I've reduced analysis time by 30% through automated data processing workflows. Winner of Protothon Hackathon 2025 for my Anemia Detection App.
                    </p>
                    
                    <div className="flex gap-4 flex-wrap">
                      <div className="bg-neutral-900/80 backdrop-blur-sm rounded-xl p-4 flex-1 min-w-[120px] border border-white/10">
                        <span className="block text-3xl font-bold">9.81</span>
                        <span className="text-sm text-neutral-500 uppercase tracking-wider">CGPA</span>
                      </div>
                      <div className="bg-neutral-900/80 backdrop-blur-sm rounded-xl p-4 flex-1 min-w-[120px] border border-white/10">
                        <span className="block text-3xl font-bold">3+</span>
                        <span className="text-sm text-neutral-500 uppercase tracking-wider">Projects</span>
                      </div>
                      <div className="bg-neutral-900/80 backdrop-blur-sm rounded-xl p-4 flex-1 min-w-[120px] border border-white/10">
                        <span className="block text-3xl font-bold">1</span>
                        <span className="text-sm text-neutral-500 uppercase tracking-wider">Hackathon Win</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          </MagneticSection>

          <MagneticSection id="projects">
            <section className="min-h-screen flex items-center px-6 py-32">
              <div className="max-w-6xl mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                    Selected Works
                  </h2>
                  <p className="text-neutral-400 text-xl mb-12 max-w-xl">
                    Projects showcasing AI/ML, backend development, and system design skills.
                  </p>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.title}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="group relative bg-neutral-900/80 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:-translate-y-2"
                    >
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs uppercase tracking-wider bg-white/5 px-2 py-1 rounded border border-white/10 text-neutral-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-neutral-400 text-sm">
                          {project.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </MagneticSection>

          <MagneticSection id="skills">
            <section className="min-h-screen flex items-center px-6 py-32">
              <div className="max-w-6xl mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                    Technical Arsenal
                  </h2>
                  <p className="text-neutral-400 text-xl">
                    Technologies I work with
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex flex-wrap justify-center gap-3"
                >
                  {skills.map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.03 }}
                      className="px-5 py-3 rounded-full bg-neutral-900/80 backdrop-blur-sm border border-white/10 hover:border-white/30 hover:text-white hover:scale-105 transition-all cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </section>
          </MagneticSection>

          <MagneticSection id="contact">
            <section className="min-h-screen flex items-center justify-center px-6 py-32">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                  Let&apos;s Collaborate
                </h2>
                <p className="text-neutral-400 text-xl mb-12 max-w-xl mx-auto">
                  Open for internships, projects, and research opportunities in AI/ML and backend development.
                </p>
                <ButtonWithIcon>
                  <a href="mailto:toxiifired@gmail.com" className="flex items-center gap-3">
                    Get in Touch
                  </a>
                </ButtonWithIcon>
              </motion.div>
            </section>
          </MagneticSection>

          <footer className="py-12 px-8 border-t border-neutral-900">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-xl font-bold">Kartik Balaji</div>
              <p className="text-sm text-neutral-500">
                © 2024. Building intelligent systems.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <FlowHoverButton
                    key={social.label}
                    icon={social.icon}
                    aria-label={social.label}
                    onClick={() => window.open(social.href, '_blank')}
                  >
                    {social.label}
                  </FlowHoverButton>
                ))}
              </div>
            </div>
          </footer>
        </main>
      </motion.div>
    </>
  );
}
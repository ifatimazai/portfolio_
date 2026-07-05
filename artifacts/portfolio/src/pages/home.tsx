import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Github, Linkedin, Terminal, Smartphone, BrainCircuit, FileText } from "lucide-react";
import { PROJECTS, SKILLS, SOCIAL_LINKS } from "@/lib/data";
import { ResumeViewer } from "@/components/resume-viewer";
import { ContactForm } from "@/components/contact-form";
import profilePhoto from "@assets/ChatGPT_Image_Jul_5,_2026,_12_30_19_PM_1783236639296.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,255,0.05),transparent_50%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-10 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                <span className="w-8 h-px bg-white/20" />
                [01] Full Stack &amp; AI Engineer
              </motion.div>

              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 bg-secondary border border-white/5 mb-8">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Available for new opportunities</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
                Engineering <span className="font-serif-accent italic font-normal text-primary">intelligent</span><br />
                systems.
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed font-light">
                I am Fatima Yousaf — a software engineer specializing in full-stack architecture, applied AI, and high-performance mobile experiences. I build serious software that scales.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4">
                <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  View My Work
                  <ArrowRight size={18} />
                </a>
                <button
                  onClick={() => setResumeOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/15 text-foreground font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                  data-testid="button-hero-resume"
                >
                  <FileText size={18} />
                  View Resume
                </button>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
                  <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-lg bg-secondary text-foreground hover:bg-white/10 transition-colors flex items-center justify-center">
                    <Github size={20} />
                  </a>
                  <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-lg bg-secondary text-foreground hover:bg-white/10 transition-colors flex items-center justify-center">
                    <Linkedin size={20} />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, clipPath: "inset(10% 10% 10% 10%)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative mx-auto w-full max-w-[280px] lg:max-w-[320px]"
            >
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-primary/40 z-20" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b border-r border-primary/40 z-20" />
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl -z-10" />

              <div className="relative w-full overflow-hidden bg-secondary border border-white/10 mx-auto">
                <img
                  src={profilePhoto}
                  alt="Fatima Yousaf"
                  className="w-full h-auto object-contain"
                  data-testid="img-hero-profile"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 font-mono text-xs text-primary tracking-widest bg-background/70 px-2 py-1">
                  [ PROFILE ]
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-muted-foreground uppercase tracking-widest">
                  <span>Fatima Yousaf</span>
                  <span className="text-primary">● Available</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Domain Expertise */}
      <section id="about" className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-sm font-mono text-primary uppercase tracking-widest mb-12">Domain Expertise</motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Full Stack Architecture", icon: <Terminal size={24} />, desc: "Designing robust, scalable backend systems paired with highly responsive frontend interfaces.", skills: SKILLS.frontend.concat(SKILLS.backend.slice(0,2)) },
                { title: "Applied AI Engineering", icon: <BrainCircuit size={24} />, desc: "Integrating LLMs and custom ML models into production applications to solve complex problems.", skills: SKILLS.ai },
                { title: "Mobile Development", icon: <Smartphone size={24} />, desc: "Crafting fluid, native-feeling cross-platform mobile experiences that don't compromise on performance.", skills: SKILLS.mobile }
              ].map((domain, i) => (
                <motion.div key={i} variants={fadeInUp} className="p-8 rounded-2xl bg-secondary border border-white/5 hover:border-primary/30 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                    {domain.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{domain.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{domain.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {domain.skills.slice(0, 4).map(skill => (
                      <span key={skill} className="px-2 py-1 bg-background text-xs font-mono text-muted-foreground rounded-md border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section id="projects" className="py-32">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-sm font-mono text-primary uppercase tracking-widest mb-16">Selected Work</motion.h2>
            
            <div className="flex flex-col gap-24">
              {PROJECTS.map((project, index) => (
                <motion.div key={project.slug} variants={fadeInUp} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
                  <Link href={`/projects/${project.slug}`} className="w-full md:w-1/2 block">
                    <motion.div
                      initial={{ clipPath: "inset(8% 8% 8% 8%)", opacity: 0 }}
                      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="aspect-[4/3] bg-secondary border border-white/5 overflow-hidden relative group cursor-pointer"
                    >
                      <span className="absolute top-4 left-4 z-10 font-mono text-xs text-primary tracking-widest bg-background/70 px-2 py-1">
                        [0{index + 1}]
                      </span>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                          View Case Study <ArrowRight size={16} />
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                  
                  <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-sm font-mono text-muted-foreground">{project.year}</span>
                      <span className="w-8 h-px bg-white/10" />
                      <span className="text-sm font-mono text-primary">{project.role}</span>
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      <Link href={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
                        {project.title}
                      </Link>
                    </h3>
                    
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {project.shortDescription}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.stack.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-secondary text-sm font-medium rounded-full border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all w-fit">
                      Read Case Study <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-card border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,255,255,0.03),transparent_50%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-6 font-mono text-xs text-muted-foreground uppercase tracking-widest">
              <span className="w-8 h-px bg-white/20" />
              [04] Get In Touch
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6">Ready to build something impactful?</motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-10 font-light">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </motion.p>
            <motion.div variants={fadeInUp} className="flex justify-center gap-6">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Linkedin size={20} /> Connect on LinkedIn
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-secondary text-foreground font-medium hover:bg-white/10 border border-white/5 transition-colors inline-flex items-center gap-2">
                <Github size={20} /> View GitHub
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-2xl mx-auto p-8 md:p-12 bg-background border border-white/5"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      <ResumeViewer open={resumeOpen} onOpenChange={setResumeOpen} />
    </div>
  );
}

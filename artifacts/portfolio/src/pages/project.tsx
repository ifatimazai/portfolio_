import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, SOCIAL_LINKS } from "@/lib/data";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find(p => p.slug === slug);
  const currentIndex = PROJECTS.findIndex(p => p.slug === slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const relatedProjects = PROJECTS.filter(p => p.slug !== slug).slice(0, 3);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold mb-4">Project not found</h1>
        <p className="text-muted-foreground mb-8">The case study you're looking for doesn't exist.</p>
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <article className="w-full pb-24">
      {/* Project Hero */}
      <header className="pt-16 pb-24 border-b border-white/5 bg-card">
        <div className="container mx-auto px-6">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors mb-12">
            <ArrowLeft size={16} /> BACK TO PROJECTS
          </Link>
          
          <div className="max-w-4xl">
            <motion.div initial="hidden" animate="visible" variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}>
              <motion.p variants={fadeInUp} className="font-mono text-sm text-primary uppercase tracking-widest mb-6">
                / {project.category}
              </motion.p>

              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                {project.title}
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground font-light mb-12 max-w-3xl leading-relaxed">
                {project.shortDescription}
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-8 md:gap-16 border-t border-white/5 pt-8">
                <div>
                  <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">Category</h4>
                  <p className="font-medium">{project.category}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">Year</h4>
                  <p className="font-medium">{project.year}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">Live Link</h4>
                  <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline inline-flex items-center gap-1">
                    View Code <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Visual */}
      <div className="container mx-auto px-6 -mt-1">
        <motion.div
          initial={{ clipPath: "inset(6% 6% 6% 6%)", opacity: 0, scale: 1.03 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="w-full aspect-[16/9] bg-secondary border border-white/5 overflow-hidden -mt-16 relative"
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Project Content */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="prose prose-invert prose-lg max-w-none"
            >
              <h2 className="text-3xl font-bold mb-6">Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                {project.description}
              </p>

              <div className="flex items-center gap-3 my-16 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                <span className="w-8 h-px bg-white/20" />
                [02] Key Features
              </div>

              <h2 className="text-3xl font-bold mb-6">Key Features</h2>
              <ul className="space-y-4 mb-12 list-none pl-0">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-card border border-white/5">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold mt-1">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Sidebar Tech Stack */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 p-8 rounded-2xl bg-card border border-white/5">
              <h3 className="text-xl font-bold mb-6">Technology Stack</h3>
              <div className="flex flex-col gap-3">
                {project.stack.map(tech => (
                  <div key={tech} className="px-4 py-3 rounded-lg bg-secondary border border-white/5 font-mono text-sm flex items-center justify-between">
                    {tech}
                    <div className="w-2 h-2 rounded-full bg-primary/50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="container mx-auto px-6 mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-12 font-mono text-xs text-muted-foreground uppercase tracking-widest">
              <span className="w-8 h-px bg-white/20" />
              [03] More Work
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p, i) => (
                <motion.div key={p.slug} variants={fadeInUp}>
                  <Link href={`/projects/${p.slug}`} className="group block">
                    <div className="aspect-[4/3] bg-secondary border border-white/5 overflow-hidden relative mb-4">
                      <span className="absolute top-3 left-3 z-10 font-mono text-xs text-primary tracking-widest bg-background/70 px-2 py-1">
                        [0{i + 1}]
                      </span>
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.shortDescription}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Next Project Footer */}
      <div className="container mx-auto px-6 mt-24">
        <Link href={`/projects/${nextProject.slug}`}>
          <div className="p-12 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors group cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="font-mono text-sm uppercase tracking-widest opacity-80 mb-2">Next Project</p>
              <h2 className="text-3xl md:text-5xl font-bold">{nextProject.title}</h2>
            </div>
            <div className="w-16 h-16 rounded-full bg-background/20 flex items-center justify-center group-hover:translate-x-2 transition-transform">
              <ArrowRight size={32} />
            </div>
          </div>
        </Link>
      </div>
    </article>
  );
}

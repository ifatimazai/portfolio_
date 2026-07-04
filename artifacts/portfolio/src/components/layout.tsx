import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Github, Linkedin, FileText } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data";
import { ResumeViewer } from "@/components/resume-viewer";

function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [location] = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Fatima<span className="text-primary">Yousaf</span>
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="/" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
            Home
          </Link>
          <a href="#about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary hidden sm:block">
            About
          </a>
          <a href="#projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary hidden sm:block">
            Work
          </a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary hidden sm:block">
            Contact
          </a>
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-nav-resume"
          >
            <FileText size={16} />
            Resume
          </button>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 mt-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold tracking-tight">
            Fatima<span className="text-primary">Yousaf</span>
          </span>
          <p className="text-sm text-muted-foreground font-mono">
            Engineer • Designer • Builder
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
      <ResumeViewer open={resumeOpen} onOpenChange={setResumeOpen} />
    </div>
  );
}

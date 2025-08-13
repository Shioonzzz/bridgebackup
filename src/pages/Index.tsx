/*
Installation steps for shadcn/ui and dependencies:
npx shadcn@latest init -d
npx shadcn@latest add button card badge separator
npm i next-themes framer-motion lucide-react
*/

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { 
  Sun, 
  Moon, 
  ChevronRight, 
  Workflow, 
  Brain, 
  Bot, 
  Mail, 
  ExternalLink,
  Calendar,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Theme Toggle Component
const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label="Toggle theme"
      className="h-10 w-10"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </Button>
  );
};

// Navbar Component
const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <a 
          href="/" 
          className="font-heading text-xl font-bold tracking-tight hover:text-primary transition-colors"
        >
          Ariyanto Catur Pamungkas
        </a>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="#highlights" className="transition-colors hover:text-primary">Work</a>
          <a href="#projects" className="transition-colors hover:text-primary">Projects</a>
          <a href="#writing" className="transition-colors hover:text-primary">Writing</a>
          <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

// Hero Component
const Hero = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden text-center px-6"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-50 via-violet-50 to-background dark:from-cyan-950/20 dark:via-violet-950/20 dark:to-background" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.1),transparent_50%)]" />
      
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Badge variant="secondary" className="mb-6 bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0">
          <Sparkles className="mr-2 h-3 w-3" />
          Open to collab · 2025
        </Badge>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-5xl font-heading font-bold tracking-tight md:text-7xl bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text"
      >
        Building Small,
        <br />
        <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
          Useful AI Tools
        </span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
      >
        Workflow automation, Telegram bots, OCR/STT, and LLM-powered utilities.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 flex flex-wrap justify-center gap-4"
      >
        <Button size="lg" className="h-12 px-8" asChild>
          <a href="#projects">
            View Projects
            <ChevronRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
        <Button variant="outline" size="lg" className="h-12 px-8" asChild>
          <a href="mailto:Bejobinggo21@gmail.com">
            <Mail className="mr-2 h-4 w-4" />
            Contact
          </a>
        </Button>
      </motion.div>
    </motion.section>
  );
};

// Highlights Component
const Highlights = () => {
  const highlights = [
    {
      icon: <Workflow className="h-6 w-6" />,
      title: "Workflow Automation",
      description: "Building seamless automation workflows with n8n to streamline repetitive tasks and improve efficiency."
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "LLM & Classification",
      description: "Implementing intelligent classification systems and LLM-powered solutions for data processing and analysis."
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: "Bots & Integrations",
      description: "Creating powerful Telegram bots and Google Sheets integrations for automated data collection and management."
    }
  ];

  return (
    <section id="highlights" className="container mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-heading font-bold tracking-tight md:text-4xl">
          What I Do
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Specializing in no-code and low-code solutions that bring AI capabilities to everyday workflows.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {highlights.map((highlight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <Card className="h-full border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary">
                    {highlight.icon}
                  </div>
                  <CardTitle className="text-xl">{highlight.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {highlight.description}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// Featured Projects Component
const FeaturedProjects = () => {
  const projects = [
    {
      title: "AI Finance Assistant",
      description: "Telegram bot that automates expense tracking using OCR, speech-to-text, and intelligent categorization with Google Sheets integration.",
      tags: ["n8n", "Tesseract", "Deepgram", "Sheets"],
      link: "#"
    },
    {
      title: "Simple Document Classifier",
      description: "LLM-powered document classification system using embeddings for automatic categorization and organization.",
      tags: ["LLM", "embeddings", "Python"],
      link: "#"
    },
    {
      title: "Telegram Receipt Logger",
      description: "Automated receipt processing bot that extracts data from images and logs it to Google Sheets for expense tracking.",
      tags: ["OCR", "Sheets", "Telegram"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="container mx-auto px-6 py-24 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-heading font-bold tracking-tight md:text-4xl">
          Featured Projects
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A selection of recent projects showcasing automation and AI integration.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <a href={project.link}>
                    View project
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// Writing Preview Component
const WritingPreview = () => {
  const articles = [
    {
      title: "Building Telegram Bots with n8n: A Complete Guide",
      date: "Jan 15, 2025",
      link: "/journal"
    },
    {
      title: "OCR Integration for Automated Document Processing",
      date: "Jan 10, 2025", 
      link: "/journal"
    },
    {
      title: "LLM-Powered Classification: From Theory to Practice",
      date: "Jan 5, 2025",
      link: "/journal"
    }
  ];

  return (
    <section id="writing" className="container mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-heading font-bold tracking-tight md:text-4xl">
          Latest Writing
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Thoughts and tutorials on automation, AI integration, and workflow optimization.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-6">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold leading-tight mb-2 hover:text-primary transition-colors">
                        <a href={article.link}>{article.title}</a>
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="mr-2 h-4 w-4" />
                        {article.date}
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground ml-4 flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Button variant="outline" asChild>
            <a href="/journal">
              Read all articles
              <ChevronRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

// Tech Stack Component
const TechStack = () => {
  const technologies = [
    "n8n", "Tesseract", "Deepgram", "Google Sheets", "Python", 
    "Node.js", "Next.js", "Tailwind", "Telegram Bot"
  ];

  return (
    <section className="container mx-auto px-6 py-24 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-heading font-bold tracking-tight md:text-4xl">
          Tech Stack
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Tools and technologies I use to build automation solutions and AI-powered applications.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
      >
        {technologies.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Badge 
              variant="secondary" 
              className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              {tech}
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

// Call to Action Component
const CallToAction = () => {
  return (
    <section id="contact" className="container mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto"
      >
        <div className="rounded-2xl border-2 border-dashed border-primary/20 bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 p-12">
          <h2 className="text-3xl font-heading font-bold tracking-tight md:text-4xl mb-4">
            Got an idea? Let's automate it.
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Whether it's a workflow automation, AI integration, or custom bot solution, 
            I'd love to help bring your ideas to life.
          </p>
          <Button size="lg" className="h-12 px-8" asChild>
            <a href="mailto:Bejobinggo21@gmail.com">
              <Mail className="mr-2 h-4 w-4" />
              Start a conversation
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

// Site Footer Component
const SiteFooter = () => {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-medium">© 2025 Ariyanto Catur Pamungkas</p>
            <p className="text-sm text-muted-foreground mt-1">
              Building automation solutions with AI
            </p>
          </div>
          
          <Separator orientation="vertical" className="hidden md:block h-12" />
          
          <div className="flex gap-6 text-sm">
            <a 
              href="mailto:Bejobinggo21@gmail.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Email
            </a>
            <a 
              href="https://linkedin.com/in/bejo-binggo-808464343/" 
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/Shioonzzz" 
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a 
              href="https://instagram.com/ariyanto_catur.p" 
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page Component
const LandingPage = () => {
  return (
    <>
      <span id="build-id" className="hidden">landing-v1</span>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <Highlights />
          <FeaturedProjects />
          <WritingPreview />
          <TechStack />
          <CallToAction />
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default LandingPage;

// Instructions:
// npx shadcn@latest init -d
// npx shadcn@latest add button card badge separator
// npm i next-themes framer-motion lucide-react

import type { Metadata } from "next";
import Link from "next/link";
import { useTheme, ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sun, Moon, Workflow, Brain, Bot, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "Ariyanto Catur Pamungkas",
  description: "Building small, useful AI tools.",
  openGraph: {
    title: "Ariyanto Catur Pamungkas",
    description: "Building small, useful AI tools.",
    url: "https://example.com",
    siteName: "Ariyanto Catur Pamungkas",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ariyanto Catur Pamungkas",
    description: "Building small, useful AI tools.",
    images: ["/og.png"],
  },
};

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <span id="build-id" className="sr-only">
          landing-v1
        </span>
        <Navbar />
        <main className="flex-1 space-y-24">
          <Hero />
          <Highlights />
          <FeaturedProjects />
          <WritingPreview />
          <TechStack />
          <CallToAction />
        </main>
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}

function Navbar() {
  const links = [
    { href: "/projects", label: "Projects" },
    { href: "/journal", label: "Journal" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
        >
          Ariyanto Catur Pamungkas
        </Link>
        <nav className="flex items-center gap-6" aria-label="Main Navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      className="relative focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" aria-hidden="true" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" aria-hidden="true" />
    </Button>
  );
}

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 text-center mt-24"
    >
      <Badge className="mb-6 bg-gradient-to-r from-cyan-500 to-violet-500 text-white">
        Open to collab · 2025
      </Badge>
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
        Building Small, Useful AI Tools
      </h1>
      <p className="mx-auto max-w-xl text-lg text-muted-foreground mb-8">
        Workflow automation, Telegram bots, OCR/STT, and LLM-powered utilities.
      </p>
      <div className="flex justify-center gap-4">
        <Button asChild className="focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500">
          <Link href="/projects">View Projects</Link>
        </Button>
        <Button
          variant="outline"
          asChild
          className="focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
        >
          <a href="mailto:ariyanto@example.com">Contact</a>
        </Button>
      </div>
    </motion.section>
  );
}

function Highlights() {
  const items = [
    {
      title: "Workflow Automation",
      icon: Workflow,
      desc: "n8n",
    },
    {
      title: "LLM & Classification",
      icon: Brain,
      desc: "",
    },
    {
      title: "Bots & Integrations",
      icon: Bot,
      desc: "Telegram, Google Sheets",
    },
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 grid gap-6 md:grid-cols-3"
    >
      {items.map((item) => (
        <Card key={item.title} className="border-muted-foreground/20 shadow-sm">
          <CardHeader>
            <item.icon className="mb-4 h-8 w-8 text-cyan-500" aria-hidden="true" />
            <CardTitle>{item.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">{item.desc}</CardContent>
        </Card>
      ))}
    </motion.section>
  );
}

function FeaturedProjects() {
  const projects = [
    {
      title: "AI Finance Assistant",
      desc: "n8n · Tesseract · Deepgram · Sheets",
      tags: ["n8n", "Tesseract", "Deepgram", "Sheets"],
    },
    {
      title: "Simple Document Classifier",
      desc: "LLM · embeddings",
      tags: ["LLM", "embeddings"],
    },
    {
      title: "Telegram Receipt Logger",
      desc: "OCR · Sheets",
      tags: ["OCR", "Sheets"],
    },
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 space-y-6"
    >
      <h2 className="text-3xl font-bold">Featured Projects</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.title} className="flex flex-col border-muted-foreground/20 shadow-sm">
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between">
              <p className="mb-4 text-muted-foreground">{project.desc}</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Button
                variant="ghost"
                className="self-start focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
                asChild
              >
                <Link href="/projects">
                  View project
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.section>
  );
}

function WritingPreview() {
  const posts = [
    { title: "Drafting effective workflows", date: "Jan 12, 2025" },
    { title: "Prompting for classification", date: "Feb 3, 2025" },
    { title: "Bots that bridge apps", date: "Mar 22, 2025" },
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Writing</h2>
        <Button
          variant="ghost"
          asChild
          className="focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
        >
          <Link href="/journal">Read all</Link>
        </Button>
      </div>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.title} className="flex flex-col md:flex-row md:items-center md:justify-between">
            <Link
              href="#"
              className="font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
            >
              {post.title}
            </Link>
            <span className="text-sm text-muted-foreground">{post.date}</span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

function TechStack() {
  const stack = [
    "n8n",
    "Tesseract",
    "Deepgram",
    "Google Sheets",
    "Python",
    "Node.js",
    "Next.js",
    "Tailwind",
    "Telegram Bot",
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 space-y-6"
    >
      <h2 className="text-3xl font-bold">Tech Stack</h2>
      <div className="flex flex-wrap gap-2">
        {stack.map((item) => (
          <Badge key={item} variant="secondary">
            {item}
          </Badge>
        ))}
      </div>
    </motion.section>
  );
}

function CallToAction() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 text-center"
    >
      <div className="mx-auto max-w-2xl rounded-lg border bg-gradient-to-r from-cyan-500 to-violet-500 p-px shadow-lg">
        <div className="rounded-lg bg-background p-8">
          <h2 className="mb-4 text-3xl font-bold">Got an idea? Let’s automate it.</h2>
          <Button
            asChild
            className="focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
          >
            <a href="mailto:ariyanto@example.com">Start a conversation</a>
          </Button>
        </div>
      </div>
    </motion.section>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 border-t py-6 text-center text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Ariyanto Catur Pamungkas. All rights reserved.</p>
    </footer>
  );
}


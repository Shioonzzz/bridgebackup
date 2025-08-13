/**
 * shadcn/ui setup:
 * npx shadcn-ui@latest init
 * npx shadcn-ui@latest add card badge button separator
 */
// @ts-nocheck

import Link from "next/link";
import { useTheme, ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Send,
  ScanText,
  Tag,
  FileSpreadsheet,
  MessageSquare,
  Sun,
  Moon,
} from "lucide-react";

// Route metadata
export const metadata = {
  title: "AI Finance Assistant via Telegram – Ariyanto Catur Pamungkas",
  description:
    "Automated expense logging through chat, voice, or images on Telegram.",
  openGraph: {
    title: "AI Finance Assistant via Telegram",
    description:
      "Automated expense logging through chat, voice, or images on Telegram.",
    url: "https://example.com/projects/ai-finance-assistant",
    siteName: "Ariyanto Catur Pamungkas",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Finance Assistant via Telegram",
    description:
      "Automated expense logging through chat, voice, or images on Telegram.",
  },
};

// Theme toggle button
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

// Page header component
function PageHeader({
  title,
  subtitle,
  meta,
}: {
  title: string;
  subtitle: string;
  meta: string[];
}) {
  return (
    <header className="space-y-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-2">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </nav>
      <h1 className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-3xl font-bold text-transparent md:text-5xl">
        {title}
      </h1>
      <p className="text-lg text-muted-foreground">{subtitle}</p>
      <div className="flex flex-wrap gap-2">
        {meta.map((item) => (
          <Badge key={item} variant="secondary">
            {item}
          </Badge>
        ))}
      </div>
    </header>
  );
}

// Generic section wrapper with motion reveal
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      className="space-y-4 py-10"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </motion.section>
  );
}

// Timeline component
const processSteps = [
  { icon: Send, title: "Telegram trigger" },
  { icon: ScanText, title: "OCR/STT" },
  { icon: Tag, title: "Classification" },
  { icon: FileSpreadsheet, title: "Google Sheets" },
  { icon: MessageSquare, title: "Reply" },
];

function Timeline({
  items,
}: {
  items: { icon: React.ComponentType<{ className?: string }>; title: string }[];
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <ol className="relative border-l border-muted pl-6">
          {items.map((item, idx) => (
            <li key={item.title} className="mb-8 ml-2">
              <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-background">
                <item.icon className="h-3 w-3" />
              </span>
              <p className="font-medium">{item.title}</p>
              {idx !== items.length - 1 && <Separator className="my-4" />}
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

// Badge list for tech stack
function Badges({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge key={item} variant="outline">
          {item}
        </Badge>
      ))}
    </div>
  );
}

// Call to action buttons
function CTAButtons() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          asChild
          className="bg-gradient-to-r from-cyan-500 to-violet-500 text-white"
        >
          <Link
            href="https://t.me/ai-finance-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Try the Telegram demo
          </Link>
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button asChild variant="secondary">
          <Link href="/projects">Back to projects</Link>
        </Button>
      </motion.div>
    </div>
  );
}

export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen bg-background text-foreground">
        {/* Top navigation */}
        <header className="border-b">
          <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4 md:px-8">
            <Link href="/" className="font-semibold">
              Ariyanto Catur Pamungkas
            </Link>
            <nav
              aria-label="Main navigation"
              className="flex items-center gap-6 text-sm text-muted-foreground"
            >
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
              <Link href="/projects" className="hover:text-foreground">
                Projects
              </Link>
              <Link href="/journal" className="hover:text-foreground">
                Journal
              </Link>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="mx-auto max-w-[1100px] px-6 leading-relaxed md:px-8">
          <PageHeader
            title="AI Finance Assistant via Telegram"
            subtitle="Automated expense logging through chat, voice, or images"
            meta={["Automation Engineer", "2024", "Prototype"]}
          />

          <Section title="Problem">
            <p>Manual finance records are time-consuming.</p>
          </Section>

          <Section title="Solution">
            <p>n8n workflow for input via text, voice, or photo.</p>
          </Section>

          <Section title="Process">
            <Timeline items={processSteps} />
          </Section>

          <Section title="Impact">
            <p>Faster logging, fewer errors, concise records.</p>
          </Section>

          <Section title="Tech Stack">
            <Badges items={["n8n", "Tesseract", "Deepgram", "Google Sheets"]} />
          </Section>

          <Section title="Demo">
            <CTAButtons />
          </Section>
        </main>

        {/* Footer */}
        <footer className="mt-20 border-t">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-6 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
            <p>© {new Date().getFullYear()} Ariyanto Catur Pamungkas</p>
            <div className="flex gap-4">
              <a
                href="mailto:ariyanto@example.com"
                className="hover:text-foreground"
              >
                Email
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                Instagram
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

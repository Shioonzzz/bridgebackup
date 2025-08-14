'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Bot, 
  MessageSquare, 
  Camera, 
  Mic, 
  FileSpreadsheet,
  Zap,
  Settings,
  Play,
  Shield,
  HelpCircle
} from "lucide-react";

export const metadata = {
  title: "AI Finance Assistant - Project Overview | Ariyanto Catur Pamungkas",
  description: "Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram with OCR and speech-to-text integration.",
  openGraph: {
    title: "AI Finance Assistant - Project Overview",
    description: "Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram with OCR and speech-to-text integration.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Finance Assistant - Project Overview",
    description: "Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram.",
  },
};

// Subnav Component
function ProjectSubnav() {
  const pathname = usePathname();
  
  const navItems = [
    { 
      href: "/projects/ai-finance-assistant", 
      label: "Overview", 
      icon: <Bot className="h-4 w-4" aria-hidden="true" /> 
    },
    { 
      href: "/projects/ai-finance-assistant/how-it-works", 
      label: "How It Works", 
      icon: <Zap className="h-4 w-4" aria-hidden="true" /> 
    },
    { 
      href: "/projects/ai-finance-assistant/demo", 
      label: "Live Demo", 
      icon: <Play className="h-4 w-4" aria-hidden="true" /> 
    },
    { 
      href: "/projects/ai-finance-assistant/setup", 
      label: "Setup Guide", 
      icon: <Settings className="h-4 w-4" aria-hidden="true" /> 
    },
    { 
      href: "/projects/ai-finance-assistant/privacy-and-faq", 
      label: "Privacy & FAQ", 
      icon: <Shield className="h-4 w-4" aria-hidden="true" /> 
    },
  ];

  return (
    <nav aria-label="Project navigation" className="border-b bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap gap-1 py-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={`gap-2 rounded-lg transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "hover:bg-muted"
                }`}
                aria-current={isActive ? "page" : undefined}
                asChild
              >
                <Link href={item.href}>
                  {item.icon}
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default function AIFinanceAssistantOverview() {
  const features = [
    {
      icon: <MessageSquare className="h-6 w-6" aria-hidden="true" />,
      title: "Text Input Processing",
      description: "Natural language processing of expense messages like 'Spent $15 on lunch at McDonald's'"
    },
    {
      icon: <Mic className="h-6 w-6" aria-hidden="true" />,
      title: "Voice Message Support", 
      description: "Speech-to-text conversion using Deepgram for hands-free expense logging"
    },
    {
      icon: <Camera className="h-6 w-6" aria-hidden="true" />,
      title: "Receipt Photo OCR",
      description: "Automatic text extraction from receipt images using Tesseract OCR technology"
    },
    {
      icon: <FileSpreadsheet className="h-6 w-6" aria-hidden="true" />,
      title: "Google Sheets Integration",
      description: "Real-time data logging to Google Sheets with automatic categorization and formatting"
    }
  ];

  const metrics = [
    { label: "Processing Accuracy", value: "92%", description: "Average accuracy across all input types" },
    { label: "Response Time", value: "3-5s", description: "Average processing time for receipts" },
    { label: "Categories Supported", value: "15+", description: "Automatic expense categorization" },
    { label: "Languages", value: "EN", description: "Currently supports English only" }
  ];

  return (
    <>
      <Helmet>
        <title>AI Finance Assistant - Project Overview | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram with OCR and speech-to-text integration." />
        <meta property="og:title" content="AI Finance Assistant - Project Overview" />
        <meta property="og:description" content="Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram with OCR and speech-to-text integration." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Finance Assistant - Project Overview" />
        <meta name="twitter:description" content="Complete overview of the AI Finance Assistant project - automated expense tracking through Telegram." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="border-b">
          <div className="container mx-auto px-6 py-4">
            <nav aria-label="Breadcrumb">
              <Link 
                href="/projects" 
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                Back to Projects
              </Link>
            </nav>
          </div>
        </div>

        {/* Project Subnav */}
        <ProjectSubnav />

        <main className="container mx-auto px-6 py-16 max-w-6xl">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-6">
              <Badge variant="outline" className="bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0">
                <Bot className="mr-2 h-3 w-3" aria-hidden="true" />
                AI-Powered Automation
              </Badge>
            </div>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-6xl mb-6">
              <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
                AI Finance Assistant
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Transform expense tracking with intelligent automation. Process receipts, voice messages, 
              and text inputs through a single Telegram interface, automatically categorized and 
              logged to Google Sheets.
            </p>

            <div className="flex flex-wrap gap-2 justify-center">
              <Badge variant="secondary">n8n Workflow</Badge>
              <Badge variant="secondary">Tesseract OCR</Badge>
              <Badge variant="secondary">Deepgram STT</Badge>
              <Badge variant="secondary">Google Sheets API</Badge>
              <Badge variant="secondary">Telegram Bot</Badge>
            </div>
          </motion.section>

          {/* Key Features */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 rounded-2xl">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary">
                          {feature.icon}
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Performance Metrics */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Performance Metrics</h2>
            
            <div className="grid gap-6 md:grid-cols-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 rounded-2xl">
                    <div className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent mb-2">
                      {metric.value}
                    </div>
                    <div className="font-semibold mb-2">{metric.label}</div>
                    <div className="text-sm text-muted-foreground">{metric.description}</div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Project Status */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Project Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-green-600 dark:text-green-400 text-xl">✓</span>
                    </div>
                    <h3 className="font-semibold mb-2">MVP Complete</h3>
                    <p className="text-sm text-muted-foreground">Core functionality implemented and tested</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-600 dark:text-blue-400 text-xl">⚡</span>
                    </div>
                    <h3 className="font-semibold mb-2">Live Demo</h3>
                    <p className="text-sm text-muted-foreground">Available for testing and feedback</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-violet-600 dark:text-violet-400 text-xl">🔄</span>
                    </div>
                    <h3 className="font-semibold mb-2">Iterating</h3>
                    <p className="text-sm text-muted-foreground">Continuous improvements based on usage</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Quick Navigation */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold mb-8">Explore the Project</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
              <Button variant="outline" size="lg" className="h-auto p-4 rounded-2xl" asChild>
                <Link href="/projects/ai-finance-assistant/how-it-works">
                  <div className="text-center">
                    <Zap className="h-6 w-6 mx-auto mb-2" aria-hidden="true" />
                    <div className="font-semibold">How It Works</div>
                    <div className="text-xs text-muted-foreground">Technical deep dive</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" size="lg" className="h-auto p-4 rounded-2xl" asChild>
                <Link href="/projects/ai-finance-assistant/demo">
                  <div className="text-center">
                    <Play className="h-6 w-6 mx-auto mb-2" aria-hidden="true" />
                    <div className="font-semibold">Try Demo</div>
                    <div className="text-xs text-muted-foreground">Interactive testing</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" size="lg" className="h-auto p-4 rounded-2xl" asChild>
                <Link href="/projects/ai-finance-assistant/setup">
                  <div className="text-center">
                    <Settings className="h-6 w-6 mx-auto mb-2" aria-hidden="true" />
                    <div className="font-semibold">Setup Guide</div>
                    <div className="text-xs text-muted-foreground">Implementation steps</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" size="lg" className="h-auto p-4 rounded-2xl" asChild>
                <Link href="/projects/ai-finance-assistant/privacy-and-faq">
                  <div className="text-center">
                    <HelpCircle className="h-6 w-6 mx-auto mb-2" aria-hidden="true" />
                    <div className="font-semibold">FAQ & Privacy</div>
                    <div className="text-xs text-muted-foreground">Questions answered</div>
                  </div>
                </Link>
              </Button>
            </div>
          </motion.section>
        </main>
      </div>
    </>
  );
}

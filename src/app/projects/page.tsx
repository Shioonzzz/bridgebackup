'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Workflow } from "lucide-react";

export const metadata = {
  title: "Projects - AI Finance Assistant | Ariyanto Catur Pamungkas",
  description: "Explore the AI Finance Assistant project - an automated expense tracking solution using Telegram, OCR, and Google Sheets integration.",
  openGraph: {
    title: "Projects - AI Finance Assistant",
    description: "Explore the AI Finance Assistant project - an automated expense tracking solution using Telegram, OCR, and Google Sheets integration.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects - AI Finance Assistant",
    description: "Explore the AI Finance Assistant project - automated expense tracking solution.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Helmet>
        <title>Projects - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Explore the AI Finance Assistant project - an automated expense tracking solution using Telegram, OCR, and Google Sheets integration." />
        <meta property="og:title" content="Projects - AI Finance Assistant" />
        <meta property="og:description" content="Explore the AI Finance Assistant project - an automated expense tracking solution using Telegram, OCR, and Google Sheets integration." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Projects - AI Finance Assistant" />
        <meta name="twitter:description" content="Explore the AI Finance Assistant project - automated expense tracking solution." />
      </Helmet>

      <span id="build-id" className="hidden">ai-fa-routes-v1</span>
      
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-6 py-16 max-w-6xl">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-4">
              Featured Project
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Dive deep into the AI Finance Assistant - a comprehensive automation solution 
              that transforms how expenses are tracked and managed.
            </p>
          </motion.header>

          {/* AI Finance Assistant Project Card */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/20 rounded-2xl overflow-hidden">
              <div className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 p-1">
                <div className="bg-card rounded-xl">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10">
                          <Bot className="h-6 w-6 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                            AI Finance Assistant
                          </CardTitle>
                          <CardDescription className="text-base mt-1">
                            Automated expense tracking via Telegram
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0">
                        <Workflow className="mr-2 h-3 w-3" aria-hidden="true" />
                        Live Project
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      A comprehensive automation solution that processes expense entries through text, 
                      voice messages, and receipt photos. Built with n8n workflows, the system leverages 
                      OCR and speech-to-text technologies to automatically categorize and log expenses 
                      to Google Sheets.
                    </p>

                    {/* Key Features */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">Key Features</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          Multi-input processing (text, voice, photo)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          Automatic expense categorization
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          OCR receipt processing
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          Real-time Google Sheets integration
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          Speech-to-text conversion
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          Telegram bot interface
                        </li>
                      </ul>
                    </div>

                    {/* Technology Stack */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">Technology Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          n8n
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          Tesseract
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          Deepgram
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          Google Sheets
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          Telegram Bot API
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          JavaScript
                        </Badge>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4">
                      <Button 
                        asChild 
                        size="lg" 
                        className="w-full sm:w-auto group/btn h-12 px-8 bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-700 hover:to-violet-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <Link href="/projects/ai-finance-assistant">
                          View Project Details
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </motion.section>

          {/* Additional Info */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This project showcases practical AI integration in everyday workflows, 
              demonstrating how no-code tools can create sophisticated automation solutions.
            </p>
          </motion.section>
        </main>
      </div>
    </>
  );
}

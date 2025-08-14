'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Send, 
  ScanText, 
  Brain, 
  FileSpreadsheet, 
  MessageSquare,
  ArrowRight,
  Workflow,
  Zap
} from "lucide-react";

export const metadata = {
  title: "How It Works - AI Finance Assistant | Ariyanto Catur Pamungkas",
  description: "Technical deep dive into the AI Finance Assistant workflow - from message input to Google Sheets logging with OCR and speech-to-text processing.",
  openGraph: {
    title: "How It Works - AI Finance Assistant",
    description: "Technical deep dive into the AI Finance Assistant workflow - from message input to Google Sheets logging with OCR and speech-to-text processing.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "How It Works - AI Finance Assistant",
    description: "Technical deep dive into the AI Finance Assistant workflow.",
  },
};

export default function HowItWorksPage() {
  const workflowSteps = [
    {
      step: 1,
      icon: <Send className="h-6 w-6" aria-hidden="true" />,
      title: "Input Received",
      description: "User sends text, voice, or photo to Telegram bot",
      details: "The n8n workflow is triggered via Telegram webhook when any message is received",
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: 2,
      icon: <ScanText className="h-6 w-6" aria-hidden="true" />,
      title: "Content Processing",
      description: "OCR extracts text from images, STT converts voice to text",
      details: "Tesseract OCR processes receipt images while Deepgram handles voice message transcription",
      color: "from-cyan-500 to-teal-500"
    },
    {
      step: 3,
      icon: <Brain className="h-6 w-6" aria-hidden="true" />,
      title: "AI Classification",
      description: "LLM analyzes content to extract amount, merchant, and category",
      details: "Advanced parsing logic identifies financial data and categorizes expenses automatically",
      color: "from-teal-500 to-green-500"
    },
    {
      step: 4,
      icon: <FileSpreadsheet className="h-6 w-6" aria-hidden="true" />,
      title: "Data Logging",
      description: "Structured data is appended to Google Sheets",
      details: "Formatted expense data with timestamp, category, and metadata is logged in real-time",
      color: "from-green-500 to-emerald-500"
    },
    {
      step: 5,
      icon: <MessageSquare className="h-6 w-6" aria-hidden="true" />,
      title: "Confirmation",
      description: "User receives confirmation with parsed details",
      details: "Telegram bot sends back structured confirmation showing how the expense was processed",
      color: "from-emerald-500 to-violet-500"
    }
  ];

  const technicalSpecs = [
    {
      category: "OCR Processing",
      items: [
        "Tesseract.js for client-side text extraction",
        "Image preprocessing for better accuracy",
        "Confidence scoring for result validation",
        "Fallback to manual entry for poor quality images"
      ]
    },
    {
      category: "Speech-to-Text",
      items: [
        "Deepgram Nova-2 model for high accuracy",
        "Real-time transcription under 3 seconds",
        "Smart formatting for currency and numbers",
        "Noise reduction and enhancement"
      ]
    },
    {
      category: "Classification Engine",
      items: [
        "Custom parsing logic for expense patterns",
        "Machine learning-based categorization",
        "Merchant name normalization",
        "Amount and currency detection"
      ]
    },
    {
      category: "Data Integration",
      items: [
        "Google Sheets API v4 integration",
        "Real-time data synchronization",
        "Custom formatting and validation",
        "Automatic column structure management"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>How It Works - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Technical deep dive into the AI Finance Assistant workflow - from message input to Google Sheets logging with OCR and speech-to-text processing." />
        <meta property="og:title" content="How It Works - AI Finance Assistant" />
        <meta property="og:description" content="Technical deep dive into the AI Finance Assistant workflow - from message input to Google Sheets logging with OCR and speech-to-text processing." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="How It Works - AI Finance Assistant" />
        <meta name="twitter:description" content="Technical deep dive into the AI Finance Assistant workflow." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="border-b">
          <div className="container mx-auto px-6 py-4">
            <nav aria-label="Breadcrumb">
              <Link 
                href="/projects/ai-finance-assistant" 
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                Back to Overview
              </Link>
            </nav>
          </div>
        </div>

        <main className="container mx-auto px-6 py-16 max-w-6xl">
          {/* Hero */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0 mb-6">
              <Workflow className="mr-2 h-3 w-3" aria-hidden="true" />
              Technical Architecture
            </Badge>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-6">
              How It <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">Works</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Dive into the technical architecture behind the AI Finance Assistant. 
              From n8n automation workflows to AI-powered text processing.
            </p>
          </motion.section>

          {/* Workflow Steps */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Complete Workflow</h2>
            
            <div className="space-y-8">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8`}
                >
                  <div className="flex-1">
                    <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 rounded-2xl">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${step.color} text-white`}>
                            {step.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="text-xs">Step {step.step}</Badge>
                            </div>
                            <CardTitle className="text-xl">{step.title}</CardTitle>
                          </div>
                        </div>
                        <CardDescription className="text-base leading-relaxed">
                          {step.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {step.details}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {index < workflowSteps.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center">
                      <ArrowRight className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Technical Specifications */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Technical Specifications</h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              {technicalSpecs.map((spec, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
                        {spec.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {spec.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* n8n Workflow Diagram */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">n8n Workflow Architecture</h2>
            
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-2xl">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="bg-background rounded-lg p-6 shadow-md">
                    <h3 className="font-semibold mb-4">Simplified n8n Flow</h3>
                    <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
                      <div className="bg-blue-100 dark:bg-blue-900 px-3 py-2 rounded-md">Telegram Trigger</div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      <div className="bg-cyan-100 dark:bg-cyan-900 px-3 py-2 rounded-md">Content Analysis</div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      <div className="bg-green-100 dark:bg-green-900 px-3 py-2 rounded-md">Data Processing</div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      <div className="bg-violet-100 dark:bg-violet-900 px-3 py-2 rounded-md">Sheets Update</div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                    The complete n8n workflow includes error handling, retry logic, and multiple 
                    processing branches for different input types. Each step includes validation 
                    and fallback mechanisms for robust operation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Performance Considerations */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Performance & Scalability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div>
                    <h3 className="font-semibold mb-2">Processing Speed</h3>
                    <p className="text-sm text-muted-foreground">
                      Average 3-5 second processing time for complex receipts, 
                      under 2 seconds for text messages
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Reliability</h3>
                    <p className="text-sm text-muted-foreground">
                      Built-in retry mechanisms and error handling ensure 
                      99.5% successful processing rate
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Scalability</h3>
                    <p className="text-sm text-muted-foreground">
                      n8n cloud infrastructure handles multiple concurrent 
                      users with automatic scaling
                    </p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button variant="outline" asChild>
                    <Link href="/projects/ai-finance-assistant/demo">
                      Try Live Demo
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/projects/ai-finance-assistant/setup">
                      Setup Guide
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </div>
    </>
  );
}

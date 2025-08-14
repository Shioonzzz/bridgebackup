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
  Settings, 
  Workflow, 
  Key, 
  Database, 
  Bot,
  CheckCircle,
  ExternalLink,
  Copy,
  AlertCircle,
  Clock
} from "lucide-react";

export const metadata = {
  title: "Setup Guide - AI Finance Assistant | Ariyanto Catur Pamungkas",
  description: "Complete setup guide for implementing the AI Finance Assistant. Step-by-step instructions for n8n, Telegram bot, OCR, and Google Sheets integration.",
  openGraph: {
    title: "Setup Guide - AI Finance Assistant",
    description: "Complete setup guide for implementing the AI Finance Assistant. Step-by-step instructions for n8n, Telegram bot, OCR, and Google Sheets integration.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setup Guide - AI Finance Assistant",
    description: "Complete setup guide for implementing the AI Finance Assistant.",
  },
};

export default function SetupPage() {
  const prerequisites = [
    { name: "n8n Account", description: "Cloud or self-hosted instance", required: true },
    { name: "Telegram Bot Token", description: "From @BotFather", required: true },
    { name: "Google Cloud Account", description: "For Sheets API access", required: true },
    { name: "Deepgram API Key", description: "For speech-to-text", required: true },
    { name: "Tesseract Setup", description: "OCR processing capability", required: false }
  ];

  const setupSteps = [
    {
      step: 1,
      title: "Create Telegram Bot",
      duration: "5 minutes",
      icon: <Bot className="h-6 w-6" aria-hidden="true" />,
      content: [
        "Open Telegram and search for @BotFather",
        "Send /newbot and follow the prompts",
        "Choose a name and username for your bot",
        "Save the bot token securely"
      ]
    },
    {
      step: 2,
      title: "Setup Google Sheets API",
      duration: "10 minutes",
      icon: <Database className="h-6 w-6" aria-hidden="true" />,
      content: [
        "Go to Google Cloud Console",
        "Create a new project or select existing",
        "Enable Google Sheets API",
        "Create service account credentials",
        "Download JSON key file"
      ]
    },
    {
      step: 3,
      title: "Configure API Keys",
      duration: "5 minutes",
      icon: <Key className="h-6 w-6" aria-hidden="true" />,
      content: [
        "Sign up for Deepgram account",
        "Generate API key from dashboard", 
        "Set up Tesseract OCR service",
        "Prepare all credentials for n8n"
      ]
    },
    {
      step: 4,
      title: "Build n8n Workflow",
      duration: "30 minutes",
      icon: <Workflow className="h-6 w-6" aria-hidden="true" />,
      content: [
        "Import workflow template to n8n",
        "Configure Telegram webhook trigger",
        "Set up credential connections",
        "Test each workflow node",
        "Deploy and activate workflow"
      ]
    }
  ];

  const configurationCode = `{
  "telegram": {
    "botToken": "YOUR_BOT_TOKEN",
    "webhookUrl": "YOUR_N8N_WEBHOOK_URL"
  },
  "googleSheets": {
    "spreadsheetId": "YOUR_SHEET_ID",
    "serviceAccountKey": "PATH_TO_JSON_KEY"
  },
  "deepgram": {
    "apiKey": "YOUR_DEEPGRAM_KEY",
    "model": "nova-2"
  },
  "tesseract": {
    "endpoint": "YOUR_OCR_ENDPOINT",
    "confidence": 0.8
  }
}`;

  const troubleshootingTips = [
    {
      issue: "Telegram webhook not receiving messages",
      solution: "Check webhook URL format and ensure n8n workflow is active"
    },
    {
      issue: "Google Sheets permission denied",
      solution: "Verify service account has edit access to the spreadsheet"
    },
    {
      issue: "OCR returning low confidence results", 
      solution: "Implement image preprocessing and adjust confidence thresholds"
    },
    {
      issue: "Speech-to-text timeout errors",
      solution: "Check audio file format and implement retry logic"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Setup Guide - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Complete setup guide for implementing the AI Finance Assistant. Step-by-step instructions for n8n, Telegram bot, OCR, and Google Sheets integration." />
        <meta property="og:title" content="Setup Guide - AI Finance Assistant" />
        <meta property="og:description" content="Complete setup guide for implementing the AI Finance Assistant. Step-by-step instructions for n8n, Telegram bot, OCR, and Google Sheets integration." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Setup Guide - AI Finance Assistant" />
        <meta name="twitter:description" content="Complete setup guide for implementing the AI Finance Assistant." />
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
              <Settings className="mr-2 h-3 w-3" aria-hidden="true" />
              Implementation Guide
            </Badge>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-6">
              <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
                Setup Guide
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Complete step-by-step instructions to implement your own AI Finance Assistant. 
              From API setup to n8n workflow deployment.
            </p>
          </motion.section>

          {/* Prerequisites */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Prerequisites</h2>
            
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>What You'll Need</CardTitle>
                <CardDescription>
                  Required accounts and services for the complete setup
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {prerequisites.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <div className={`w-3 h-3 rounded-full ${item.required ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                      </div>
                      <Badge variant={item.required ? "destructive" : "secondary"} className="text-xs">
                        {item.required ? "Required" : "Optional"}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Setup Steps */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Implementation Steps</h2>
            
            <div className="space-y-8">
              {setupSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 rounded-2xl">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white">
                            {step.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="text-xs">Step {step.step}</Badge>
                            </div>
                            <CardTitle className="text-xl">{step.title}</CardTitle>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" aria-hidden="true" />
                          {step.duration}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ol className="space-y-2">
                        {step.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5 flex-shrink-0">
                              {itemIndex + 1}
                            </span>
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Configuration Template */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Configuration Template</h2>
            
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Copy className="h-5 w-5 text-primary" aria-hidden="true" />
                  Environment Configuration
                </CardTitle>
                <CardDescription>
                  Sample configuration file for your environment variables
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <pre className="bg-muted/50 rounded-lg p-4 text-sm overflow-x-auto border">
                    <code>{configurationCode}</code>
                  </pre>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="absolute top-2 right-2"
                    onClick={() => navigator.clipboard.writeText(configurationCode)}
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Replace the placeholder values with your actual API keys and configuration details.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {/* n8n Workflow Template */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">n8n Workflow Template</h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Download Template</CardTitle>
                  <CardDescription>
                    Pre-built n8n workflow ready for import
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    The workflow template includes all necessary nodes, triggers, and logic 
                    for processing Telegram messages through OCR, STT, and Google Sheets integration.
                  </p>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/assets/ai-finance-assistant-workflow.json" download>
                      <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                      Download n8n Template
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Import Instructions</CardTitle>
                  <CardDescription>
                    How to import and configure the workflow
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">1</span>
                      Open your n8n instance
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">2</span>
                      Click "Import from File"
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">3</span>
                      Select the downloaded JSON file
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">4</span>
                      Configure credentials for each service
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">5</span>
                      Test and activate the workflow
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Troubleshooting */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Troubleshooting</h2>
            
            <Card className="border-amber-200 dark:border-amber-800 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  Common Issues & Solutions
                </CardTitle>
                <CardDescription>
                  Quick fixes for the most common setup problems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {troubleshootingTips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="border-l-4 border-amber-500 pl-4"
                    >
                      <h3 className="font-semibold text-sm mb-2">{tip.issue}</h3>
                      <p className="text-sm text-muted-foreground">{tip.solution}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Next Steps */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 rounded-2xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Ready to Deploy?</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Test your implementation with the demo first, then explore privacy considerations.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="h-12 px-8" asChild>
                    <Link href="/projects/ai-finance-assistant/demo">
                      <CheckCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                      Test Your Setup
                    </Link>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                    <Link href="/projects/ai-finance-assistant/privacy-and-faq">
                      Privacy & FAQ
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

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
  MessageSquare, 
  Mic, 
  Camera, 
  Send, 
  CheckCircle, 
  AlertTriangle, 
  Shield, 
  Bot,
  Receipt,
  Play,
  ExternalLink
} from "lucide-react";

export const metadata = {
  title: "Live Demo - AI Finance Assistant | Ariyanto Catur Pamungkas",
  description: "Try the AI Finance Assistant Telegram bot with real examples. Test text messages, voice notes, and receipt photos for automated expense tracking.",
  openGraph: {
    title: "Live Demo - AI Finance Assistant",
    description: "Try the AI Finance Assistant Telegram bot with real examples. Test text messages, voice notes, and receipt photos for automated expense tracking.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Demo - AI Finance Assistant",
    description: "Try the AI Finance Assistant Telegram bot with real examples.",
  },
};

export default function DemoPage() {
  const sampleCommands = [
    {
      type: "Text",
      icon: <MessageSquare className="h-5 w-5" aria-hidden="true" />,
      example: "Spent $15 on lunch at McDonald's",
      description: "Simple text message with amount and description",
      color: "from-blue-500 to-cyan-500"
    },
    {
      type: "Voice",
      icon: <Mic className="h-5 w-5" aria-hidden="true" />,
      example: "Voice message: 'Bought groceries for fifty dollars at Walmart'",
      description: "Voice notes automatically transcribed and processed",
      color: "from-cyan-500 to-teal-500"
    },
    {
      type: "Receipt Photo",
      icon: <Camera className="h-5 w-5" aria-hidden="true" />,
      example: "Photo of receipt from restaurant or store",
      description: "OCR extracts merchant, amount, and date automatically",
      color: "from-teal-500 to-green-500"
    }
  ];

  const demoSteps = [
    {
      step: 1,
      title: "Access the Bot",
      description: "Click the demo button below to open the Telegram bot"
    },
    {
      step: 2,
      title: "Start Conversation",
      description: "Send /start to initialize the bot and get instructions"
    },
    {
      step: 3,
      title: "Test Features",
      description: "Try any of the sample commands or send your own expense"
    },
    {
      step: 4,
      title: "Review Results",
      description: "Bot responds with parsed expense details and confirmation"
    }
  ];

  const limitations = [
    "OCR works best with clear, well-lit receipt images",
    "Currently supports English language only",
    "Voice recognition requires clear audio without background noise",
    "Categories are auto-assigned based on merchant/description patterns",
    "Processing may take 3-5 seconds for complex receipts"
  ];

  return (
    <>
      <Helmet>
        <title>Live Demo - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Try the AI Finance Assistant Telegram bot with real examples. Test text messages, voice notes, and receipt photos for automated expense tracking." />
        <meta property="og:title" content="Live Demo - AI Finance Assistant" />
        <meta property="og:description" content="Try the AI Finance Assistant Telegram bot with real examples. Test text messages, voice notes, and receipt photos for automated expense tracking." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Live Demo - AI Finance Assistant" />
        <meta name="twitter:description" content="Try the AI Finance Assistant Telegram bot with real examples." />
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
              <Play className="mr-2 h-3 w-3" aria-hidden="true" />
              Interactive Demo
            </Badge>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-6">
              <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
                Live Demo
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Experience the AI Finance Assistant in action. Test real expense tracking with 
              text messages, voice notes, and receipt photos through our Telegram bot.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-700 hover:to-violet-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                asChild
              >
                <Link 
                  href="https://t.me/ai_finance_demo_bot" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Bot className="mr-2 h-5 w-5" aria-hidden="true" />
                  Open Telegram Demo
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>
          </motion.section>

          {/* What You Can Try */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">What You Can Try</h2>
            
            <div className="grid gap-8 md:grid-cols-3">
              {sampleCommands.map((command, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 rounded-2xl">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${command.color} text-white`}>
                          {command.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{command.type}</CardTitle>
                          <CardDescription className="text-sm">
                            {command.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg bg-muted/50 p-4 text-sm font-mono border-l-4 border-primary/30">
                        {command.example}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* How to Get Started */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">How to Get Started</h2>
            
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Send className="h-5 w-5 text-primary" aria-hidden="true" />
                  Step-by-Step Instructions
                </CardTitle>
                <CardDescription>
                  Follow these simple steps to test the AI Finance Assistant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {demoSteps.map((step, index) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600 text-white flex items-center justify-center text-lg font-bold mx-auto mb-4">
                        {step.step}
                      </div>
                      <h3 className="font-semibold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Expected Output */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Expected Output</h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Receipt className="h-5 w-5 text-primary" aria-hidden="true" />
                    Sample Response
                  </CardTitle>
                  <CardDescription>
                    Here's what the bot returns after processing your expense
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm space-y-2 border-l-4 border-green-500">
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold">
                      <CheckCircle className="h-4 w-4" aria-hidden="true" />
                      Expense logged successfully!
                    </div>
                    <Separator className="my-3" />
                    <div className="space-y-1 text-xs">
                      <p><span className="text-muted-foreground">Amount:</span> <span className="font-semibold">$15.00</span></p>
                      <p><span className="text-muted-foreground">Merchant:</span> McDonald's</p>
                      <p><span className="text-muted-foreground">Category:</span> Food & Dining</p>
                      <p><span className="text-muted-foreground">Date:</span> {new Date().toLocaleDateString()}</p>
                      <p><span className="text-muted-foreground">Time:</span> {new Date().toLocaleTimeString()}</p>
                      <p><span className="text-muted-foreground">Status:</span> ✅ Added to Google Sheets</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" aria-hidden="true" />
                    Processing Info
                  </CardTitle>
                  <CardDescription>
                    Additional details about the processing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" aria-hidden="true" />
                      <span>Text parsed with 95% confidence</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" aria-hidden="true" />
                      <span>Category auto-assigned</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" aria-hidden="true" />
                      <span>Google Sheets updated</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" aria-hidden="true" />
                      <span>Processing time: 2.3 seconds</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Limitations */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Known Limitations</h2>
            
            <Card className="border-amber-200 dark:border-amber-800 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  Please Keep in Mind
                </CardTitle>
                <CardDescription>
                  Understanding these limitations helps set proper expectations for the demo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {limitations.map((limitation, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-amber-500 mt-1 text-sm">•</span>
                      <span className="text-sm leading-relaxed">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          {/* Privacy Notice */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                  Important Privacy Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-100/50 dark:bg-red-900/20 rounded-lg p-4 space-y-3">
                  <p className="font-semibold text-red-800 dark:text-red-200">
                    Do NOT send sensitive or real financial data
                  </p>
                  <ul className="space-y-2 text-sm text-red-700 dark:text-red-300">
                    <li>• Use sample amounts and fake merchant names only</li>
                    <li>• Avoid sending real bank account or credit card information</li>
                    <li>• This is a demonstration bot - data may be logged for testing</li>
                    <li>• For production use, implement proper encryption and data handling</li>
                  </ul>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  This demo is designed to showcase functionality only. In a production environment, 
                  all data would be encrypted and handled according to financial data protection standards.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {/* CTA */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 rounded-2xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Ready to Try the Demo?</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Experience the convenience of automated expense tracking through Telegram.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="h-12 px-8 bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-700 hover:to-violet-700"
                    asChild
                  >
                    <Link 
                      href="https://t.me/ai_finance_demo_bot" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Open Demo Bot
                      <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                    <Link href="/projects/ai-finance-assistant/how-it-works">
                      Learn How It Works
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

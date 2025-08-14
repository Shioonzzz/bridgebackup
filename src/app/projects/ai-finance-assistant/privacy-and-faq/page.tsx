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
  Shield, 
  Lock, 
  Eye, 
  Server, 
  HelpCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  ExternalLink
} from "lucide-react";

export const metadata = {
  title: "Privacy & FAQ - AI Finance Assistant | Ariyanto Catur Pamungkas",
  description: "Privacy policy, data handling practices, and frequently asked questions about the AI Finance Assistant Telegram bot and automation workflow.",
  openGraph: {
    title: "Privacy & FAQ - AI Finance Assistant",
    description: "Privacy policy, data handling practices, and frequently asked questions about the AI Finance Assistant Telegram bot and automation workflow.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy & FAQ - AI Finance Assistant",
    description: "Privacy policy and FAQ for the AI Finance Assistant.",
  },
};

export default function PrivacyAndFAQPage() {
  const privacyPrinciples = [
    {
      icon: <Lock className="h-6 w-6" aria-hidden="true" />,
      title: "Data Encryption",
      description: "All data transmission uses TLS encryption",
      details: "Messages between Telegram, n8n, and Google Sheets are encrypted in transit using industry-standard TLS protocols."
    },
    {
      icon: <Eye className="h-6 w-6" aria-hidden="true" />,
      title: "Minimal Data Collection",
      description: "Only expense-related information is processed",
      details: "The bot only processes and stores expense amounts, merchant names, dates, and categories. No personal identification data is collected."
    },
    {
      icon: <Server className="h-6 w-6" aria-hidden="true" />,
      title: "Secure Storage",
      description: "Data stored in your own Google Sheets",
      details: "All expense data is stored in your personal Google Sheets account, giving you full control over your financial information."
    },
    {
      icon: <Shield className="h-6 w-6" aria-hidden="true" />,
      title: "No Third-Party Sharing",
      description: "Your data is never shared with external parties",
      details: "Expense data is only processed for the intended functionality and never shared with advertisers or third-party services."
    }
  ];

  const faqItems = [
    {
      category: "General",
      questions: [
        {
          q: "How accurate is the expense recognition?",
          a: "The system achieves approximately 85-92% accuracy depending on input quality. OCR works best with clear, well-lit receipt images, while voice recognition performs optimally with clear audio."
        },
        {
          q: "What file formats are supported for receipts?",
          a: "The OCR system supports common image formats including JPEG, PNG, and WEBP. For best results, ensure images are clear, well-lit, and text is legible."
        },
        {
          q: "Can I use this for business expenses?",
          a: "While the system can process business expenses, ensure compliance with your organization's data handling policies. Consider implementing additional security measures for sensitive business data."
        }
      ]
    },
    {
      category: "Technical",
      questions: [
        {
          q: "How long does processing take?",
          a: "Text messages are processed almost instantly (under 2 seconds). Voice messages typically take 3-5 seconds, while receipt images may take 5-10 seconds depending on complexity."
        },
        {
          q: "What happens if OCR fails to read a receipt?",
          a: "If OCR confidence is below the threshold (80%), the bot will ask you to manually enter the expense details or try taking a clearer photo."
        },
        {
          q: "Can I customize the expense categories?",
          a: "Yes, the n8n workflow can be modified to include custom categories. You can also train the classification logic to recognize specific merchants or expense types."
        },
        {
          q: "Is there a limit to how many expenses I can log?",
          a: "There's no hard limit from the bot itself. Limits depend on your Google Sheets capacity and API quotas for the various services used."
        }
      ]
    },
    {
      category: "Privacy & Security",
      questions: [
        {
          q: "Where is my data stored?",
          a: "Your expense data is stored exclusively in your personal Google Sheets account. The n8n workflow temporarily processes data but doesn't retain it permanently."
        },
        {
          q: "Can you see my financial information?",
          a: "No, I cannot access your expense data. The system is designed for personal use, and all data flows directly to your own Google Sheets account."
        },
        {
          q: "What if I want to delete my data?",
          a: "Since data is stored in your Google Sheets, you have full control. Simply delete the spreadsheet or specific entries to remove your data completely."
        },
        {
          q: "Is the demo bot safe to use?",
          a: "The demo bot is safe for testing with sample data. However, never send real financial information through the demo. Use fake amounts and merchant names only."
        }
      ]
    },
    {
      category: "Troubleshooting",
      questions: [
        {
          q: "The bot isn't responding to my messages",
          a: "Check that the n8n workflow is active and the Telegram webhook is properly configured. Ensure your bot token is valid and the workflow has proper permissions."
        },
        {
          q: "Google Sheets isn't updating",
          a: "Verify that the service account has edit permissions on your spreadsheet. Check the Google Sheets API quotas and ensure the spreadsheet ID is correct."
        },
        {
          q: "Voice messages aren't being transcribed",
          a: "Ensure your Deepgram API key is valid and has sufficient credits. Check that the audio format is supported (most common formats work)."
        },
        {
          q: "How do I get support for setup issues?",
          a: "For technical support, please check the setup guide first. For persistent issues, you can reach out through the contact information provided on the main site."
        }
      ]
    }
  ];

  const dataHandlingFlow = [
    { step: "Message Received", description: "Telegram forwards message to n8n webhook" },
    { step: "Content Processing", description: "OCR/STT processes content, extracts expense data" },
    { step: "Data Validation", description: "System validates and structures the expense information" },
    { step: "Sheet Update", description: "Data is written to your personal Google Sheets" },
    { step: "Confirmation", description: "Success confirmation sent back to Telegram" }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy & FAQ - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Privacy policy, data handling practices, and frequently asked questions about the AI Finance Assistant Telegram bot and automation workflow." />
        <meta property="og:title" content="Privacy & FAQ - AI Finance Assistant" />
        <meta property="og:description" content="Privacy policy, data handling practices, and frequently asked questions about the AI Finance Assistant Telegram bot and automation workflow." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy & FAQ - AI Finance Assistant" />
        <meta name="twitter:description" content="Privacy policy and FAQ for the AI Finance Assistant." />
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
              <Shield className="mr-2 h-3 w-3" aria-hidden="true" />
              Privacy & Support
            </Badge>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-6">
              Privacy & <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">FAQ</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive information about data handling, privacy practices, and answers 
              to frequently asked questions about the AI Finance Assistant.
            </p>
          </motion.section>

          {/* Privacy Principles */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Privacy Principles</h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              {privacyPrinciples.map((principle, index) => (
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
                          {principle.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{principle.title}</CardTitle>
                          <CardDescription className="text-sm">
                            {principle.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {principle.details}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Data Handling Flow */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Data Handling Process</h2>
            
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-center">How Your Data Flows</CardTitle>
                <CardDescription className="text-center">
                  Transparent overview of data processing and storage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dataHandlingFlow.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4 p-4 bg-background rounded-lg"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">{step.step}</h3>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* FAQ Sections */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-8">
              {faqItems.map((category, categoryIndex) => (
                <motion.div
                  key={categoryIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {category.questions.map((item, itemIndex) => (
                          <div key={itemIndex} className="space-y-2">
                            <h3 className="font-semibold text-sm leading-relaxed">
                              {item.q}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-primary/20">
                              {item.a}
                            </p>
                            {itemIndex < category.questions.length - 1 && (
                              <Separator className="mt-4" />
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Important Notices */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Important Notices</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                    <Info className="h-5 w-5" aria-hidden="true" />
                    Demo Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                    The demo bot is for testing purposes only. Never send real financial 
                    information through the demo. Use sample amounts and fictional merchant 
                    names to test functionality.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    Production Use
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                    For production use with real financial data, implement additional 
                    security measures such as end-to-end encryption and regular security 
                    audits of your n8n workflow.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Contact & Support */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 rounded-2xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Need More Help?</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  If you have questions not covered here or need technical support, 
                  feel free to reach out.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="h-12 px-8" asChild>
                    <Link href="/contact">
                      Contact Support
                    </Link>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                    <Link href="/projects/ai-finance-assistant/setup">
                      <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                      Setup Guide
                    </Link>
                  </Button>
                </div>
                
                <Separator className="my-6" />
                
                <p className="text-xs text-muted-foreground">
                  This project is provided as-is for educational and personal use. 
                  Always ensure compliance with your local data protection regulations.
                </p>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </div>
    </>
  );
}

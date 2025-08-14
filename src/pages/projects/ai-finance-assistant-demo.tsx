import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Helmet } from "react-helmet-async";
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
  FileText,
  Sun,
  Moon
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
          <a href="/#highlights" className="transition-colors hover:text-primary">Work</a>
          <a href="/#projects" className="transition-colors hover:text-primary">Projects</a>
          <a href="/#writing" className="transition-colors hover:text-primary">Writing</a>
          <a href="/#contact" className="transition-colors hover:text-primary">Contact</a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

// Footer Component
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

// Demo Page Component
const AIFinanceAssistantDemo = () => {
  const sampleCommands = [
    {
      type: "Text",
      icon: <MessageSquare className="h-5 w-5" />,
      example: "Spent $15 on lunch at McDonald's",
      description: "Simple text message with amount and description"
    },
    {
      type: "Voice",
      icon: <Mic className="h-5 w-5" />,
      example: "Voice message: 'Bought groceries for fifty dollars at Walmart'",
      description: "Voice notes automatically transcribed and processed"
    },
    {
      type: "Receipt Photo",
      icon: <Camera className="h-5 w-5" />,
      example: "Photo of receipt from restaurant or store",
      description: "OCR extracts merchant, amount, and date automatically"
    }
  ];

  const limitations = [
    "OCR works best with clear, well-lit receipt images",
    "Currently supports English language only",
    "Voice recognition requires clear audio",
    "Categories are auto-assigned based on merchant/description",
    "Processing may take 3-5 seconds for complex receipts"
  ];

  return (
    <>
      <Helmet>
        <title>Live Demo - AI Finance Assistant | Ariyanto Catur Pamungkas</title>
        <meta name="description" content="Try the Telegram demo of the AI Finance Assistant. Test text, voice, and photo receipt logging with automated expense tracking." />
        <meta property="og:title" content="Live Demo - AI Finance Assistant" />
        <meta property="og:description" content="Try the Telegram demo of the AI Finance Assistant. Test text, voice, and photo receipt logging with automated expense tracking." />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Live Demo - AI Finance Assistant" />
        <meta name="twitter:description" content="Try the Telegram demo of the AI Finance Assistant." />
      </Helmet>

      <span id="build-id" className="hidden">demo-v1</span>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="container mx-auto px-6 py-8 max-w-4xl">
          {/* Breadcrumb */}
          <motion.nav 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            aria-label="Breadcrumb" 
            className="mb-8"
          >
            <a 
              href="/#projects" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Projects
            </a>
          </motion.nav>

          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4 bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0">
                <Bot className="mr-2 h-3 w-3" />
                Interactive Demo
              </Badge>
              
              <h1 className="text-4xl font-heading font-bold tracking-tight md:text-6xl mb-6">
                <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
                  Live Demo
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Try the AI Finance Assistant Telegram bot with real examples. Test text messages, voice notes, and receipt photos to see automated expense tracking in action.
              </p>
            </div>
          </motion.section>

          {/* What You Can Try */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl font-semibold mb-6">What You Can Try</h2>
            
            <div className="grid gap-6 md:grid-cols-3">
              {sampleCommands.map((command, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary">
                          {command.icon}
                        </div>
                        <CardTitle className="text-lg">{command.type}</CardTitle>
                      </div>
                      <CardDescription className="text-sm leading-relaxed">
                        {command.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg bg-muted/50 p-3 text-sm font-mono">
                        {command.example}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Demo Instructions */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl font-semibold mb-6">Demo Instructions</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  How to Get Started
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">1</span>
                    <p>Click "Open the Telegram demo" button below to access the bot</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">2</span>
                    <p>Start the conversation with <code className="bg-muted px-2 py-1 rounded text-sm">/start</code></p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">3</span>
                    <p>Try any of the sample commands above or send your own expense</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">4</span>
                    <p>The bot will reply with parsed expense details and confirmation</p>
                  </div>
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
            <h2 className="text-2xl font-semibold mb-6">Expected Output</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5 text-primary" />
                  Sample Parsed Result
                </CardTitle>
                <CardDescription>
                  Here's what the bot will return after processing your expense
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm space-y-2">
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle className="h-4 w-4" />
                    <span className="font-semibold">Expense logged successfully!</span>
                  </div>
                  <Separator className="my-3" />
                  <div className="space-y-1">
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
          </motion.section>

          {/* Known Limitations */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl font-semibold mb-6">Known Limitations</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Please Keep in Mind
                </CardTitle>
                <CardDescription>
                  Understanding these limitations will help set proper expectations for the demo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {limitations.map((limitation, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{limitation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          {/* Safety & Fair Use */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl font-semibold mb-6">Safety & Fair Use</h2>
            
            <Card className="border-amber-200 dark:border-amber-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <Shield className="h-5 w-5" />
                  Important Privacy Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-50 dark:bg-amber-950/20 rounded-lg p-4 space-y-3">
                  <p className="font-semibold text-amber-800 dark:text-amber-200">
                    Do NOT send sensitive or real financial data
                  </p>
                  <ul className="space-y-2 text-sm text-amber-700 dark:text-amber-300">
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

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="rounded-2xl border-2 border-dashed border-primary/20 bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20 p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Try It?</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Experience the convenience of automated expense tracking through Telegram.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" className="h-12 px-8" asChild>
                    <a 
                      href="#" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Open the Telegram demo
                    </a>
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                    <a href="/#projects">
                      <FileText className="mr-2 h-4 w-4" />
                      View All Projects
                    </a>
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.section>
        </main>
        
        <SiteFooter />
      </div>
    </>
  );
};

export default AIFinanceAssistantDemo;

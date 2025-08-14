import { useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Send, 
  ScanText, 
  Brain, 
  FileSpreadsheet, 
  MessageSquare,
  ArrowRight,
  CheckCircle
} from "lucide-react";

// Sub-navigation Component
function ProjectSubNav() {
  const location = useLocation();
  
  const navItems = [
    { 
      href: "/projects/ai-finance-assistant", 
      label: "Overview"
    },
    { 
      href: "/projects/ai-finance-assistant/how-it-works", 
      label: "How it works"
    },
    { 
      href: "/projects/ai-finance-assistant/demo", 
      label: "Demo"
    },
    { 
      href: "/projects/ai-finance-assistant/setup", 
      label: "Setup"
    },
    { 
      href: "/projects/ai-finance-assistant/privacy-and-faq", 
      label: "Privacy & FAQ"
    },
  ];

  return (
    <nav aria-label="Project navigation" className="border-b bg-gradient-cyan-violet-soft">
      <div className="modern-container">
        <div className="flex flex-wrap gap-2 py-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={`rounded-2xl transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-600 to-violet-600 text-white shadow-soft" 
                    : "hover:bg-white/50 dark:hover:bg-white/10"
                }`}
                aria-current={isActive ? "page" : undefined}
                asChild
              >
                <a href={item.href}>
                  {item.label}
                </a>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default function AIFinanceAssistantOverview() {
  const processSteps = [
    {
      icon: <Send className="h-5 w-5" aria-hidden="true" />,
      title: "Telegram trigger",
      description: "User sends message, voice, or photo"
    },
    {
      icon: <ScanText className="h-5 w-5" aria-hidden="true" />,
      title: "OCR/STT",
      description: "Extract text from images or transcribe voice"
    },
    {
      icon: <Brain className="h-5 w-5" aria-hidden="true" />,
      title: "Classification",
      description: "AI categorizes and extracts expense data"
    },
    {
      icon: <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />,
      title: "Google Sheets",
      description: "Data logged to spreadsheet automatically"
    },
    {
      icon: <MessageSquare className="h-5 w-5" aria-hidden="true" />,
      title: "Reply",
      description: "Confirmation sent back to user"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="modern-container section-spacing">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-heading font-bold tracking-tight md:text-6xl mb-6 text-high-contrast">
              <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
                AI Finance Assistant
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Automated expense tracking through Telegram with intelligent OCR, speech-to-text, 
              and seamless Google Sheets integration. Transform how you manage financial records 
              with no-code automation.
            </p>

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge className="badge-tech text-sm py-2 px-4">
                n8n
              </Badge>
              <Badge className="badge-tech text-sm py-2 px-4">
                Tesseract
              </Badge>
              <Badge className="badge-tech text-sm py-2 px-4">
                Deepgram
              </Badge>
              <Badge className="badge-tech text-sm py-2 px-4">
                Sheets
              </Badge>
            </div>
          </motion.header>
        </section>

        {/* Project Sub-navigation */}
        <ProjectSubNav />

        {/* Overview Content */}
        <main className="modern-container section-spacing">
          {/* Process Flow */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-high-contrast">
              How It Works
            </h2>
            
            <Card className="card-modern rounded-2xl shadow-soft-lg max-w-5xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  Complete Automation Flow
                </CardTitle>
                <CardDescription className="text-center text-lg">
                  Five seamless steps from input to organized data
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid gap-6 md:grid-cols-5">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary mx-auto mb-4">
                        {step.icon}
                      </div>
                      <h3 className="font-semibold mb-2 text-high-contrast">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                      {index < processSteps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground mx-auto mt-4 hidden md:block" aria-hidden="true" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Benefits Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
              {/* Key Benefits */}
              <Card className="card-modern rounded-2xl shadow-soft">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <CheckCircle className="h-6 w-6 text-green-500" aria-hidden="true" />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 mt-2 flex-shrink-0"></span>
                      <div>
                        <h3 className="font-semibold text-high-contrast">Faster Logging</h3>
                        <p className="text-sm text-muted-foreground">
                          Record expenses in seconds through voice, text, or photo
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 mt-2 flex-shrink-0"></span>
                      <div>
                        <h3 className="font-semibold text-high-contrast">Fewer Errors</h3>
                        <p className="text-sm text-muted-foreground">
                          AI-powered categorization reduces manual entry mistakes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 mt-2 flex-shrink-0"></span>
                      <div>
                        <h3 className="font-semibold text-high-contrast">Concise Records</h3>
                        <p className="text-sm text-muted-foreground">
                          Structured data automatically organized in Google Sheets
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Why This Matters */}
              <Card className="card-modern rounded-2xl shadow-soft">
                <CardHeader>
                  <CardTitle className="text-2xl">
                    Why This Matters
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Traditional expense tracking is time-consuming and error-prone. This AI-powered 
                    solution eliminates friction by accepting natural inputs—speak your expense, 
                    snap a receipt, or send a quick message.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    The automation handles the tedious work of data entry, categorization, and 
                    organization, giving you clean, analyzable financial records without the 
                    manual overhead.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Call to Action */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="card-modern rounded-2xl shadow-soft-lg bg-gradient-cyan-violet-soft max-w-4xl mx-auto">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-high-contrast">
                  Ready to Explore?
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Dive deeper into the technical implementation or try the live demo.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="btn-gradient h-12 px-8" asChild>
                    <a href="/projects/ai-finance-assistant/how-it-works">
                      How It Works
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="btn-outline-subtle h-12 px-8" asChild>
                    <a href="/projects/ai-finance-assistant/demo">
                      Try Demo
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </div>
    </Layout>
  );
}

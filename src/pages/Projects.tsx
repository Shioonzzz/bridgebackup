import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, ExternalLink, Sparkles } from "lucide-react";

const Projects = () => {
  return (
    <Layout>
      <main className="modern-container section-spacing">
        {/* Header - copied from homepage */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden text-center px-6 mb-16"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-50 via-violet-50 to-background dark:from-cyan-950/20 dark:via-violet-950/20 dark:to-background" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.1),transparent_50%)]" />

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Badge variant="secondary" className="mb-6 bg-gradient-to-r from-cyan-100 to-violet-100 dark:from-cyan-900 dark:to-violet-900 border-0">
              <Bot className="mr-2 h-3 w-3" />
              Featured Project · 2025
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl font-heading font-bold tracking-tight md:text-7xl bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text"
          >
            AI Finance
            <br />
            <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
              Assistant
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            Automated finance logging bot using n8n, OCR, STT, and Google Sheets integration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" className="btn-gradient h-12 px-8" asChild>
              <Link to="/projects/ai-finance-assistant">
                View Case Study
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="btn-outline-subtle h-12 px-8" asChild>
              <a
                href="https://t.me/Aiagent_assitance_bot"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Try Bot
              </a>
            </Button>
          </motion.div>
        </motion.header>

        {/* AI Finance Assistant Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="card-modern group hover:shadow-soft-xl transition-all duration-500 rounded-2xl overflow-hidden">
            <div className="bg-gradient-cyan-violet-soft p-1 rounded-2xl">
              <div className="bg-card rounded-xl">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10">
                      <Bot className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl font-bold group-hover:text-primary transition-colors mb-3 text-high-contrast">
                        AI Finance Assistant via Telegram
                      </CardTitle>
                      <CardDescription className="text-lg leading-relaxed">
                        Automated finance logging bot using n8n, OCR, STT, and Google Sheets.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-8">
                  {/* Technology Badges */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg text-high-contrast">Technology Stack</h3>
                    <div className="flex flex-wrap gap-3">
                      <Badge className="badge-tech text-sm py-2 px-4">
                        n8n
                      </Badge>
                      <Badge className="badge-tech text-sm py-2 px-4">
                        OCR
                      </Badge>
                      <Badge className="badge-tech text-sm py-2 px-4">
                        STT
                      </Badge>
                      <Badge className="badge-tech text-sm py-2 px-4">
                        Google Sheets
                      </Badge>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      asChild
                      size="lg"
                      className="btn-gradient h-12 px-8 font-semibold group/btn"
                    >
                      <Link to="/projects/ai-finance-assistant">
                        View Case Study
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="btn-outline-subtle h-12 px-8 font-semibold group/btn"
                    >
                      <a
                        href="https://t.me/Aiagent_assitance_bot"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Try Telegram Bot
                        <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                      </a>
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
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            This project demonstrates practical AI integration in everyday workflows,
            showcasing how no-code tools can create sophisticated automation solutions.
          </p>
        </motion.section>
      </main>
    </Layout>
  );
};

export default Projects;

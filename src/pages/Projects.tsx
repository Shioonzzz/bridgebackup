import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";

const Projects = () => {
  return (
    <Layout>
      <span id="build-id" className="hidden">ai-fa-builder-v1</span>

      <main className="modern-container section-spacing">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-heading font-bold tracking-tight md:text-5xl mb-4">
            Projects
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore my featured automation project showcasing AI integration in real-world workflows.
          </p>
        </motion.header>

        {/* AI Finance Assistant Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="card-modern group hover:shadow-soft-xl transition-all duration-500">
            <div className="bg-gradient-cyan-violet-soft p-1 rounded-2xl">
              <div className="bg-card rounded-xl">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10">
                      <Bot className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl font-bold group-hover:text-primary transition-colors mb-2">
                        AI Finance Assistant
                      </CardTitle>
                      <CardDescription className="text-lg leading-relaxed">
                        Telegram bot for expense tracking using OCR/STT, classification, and Google Sheets.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-8">
                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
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

                  {/* CTA Button */}
                  <div className="flex justify-center">
                    <Button
                      asChild
                      size="lg"
                      className="btn-gradient h-14 px-8 text-lg font-semibold group/btn"
                    >
                      <Link to="/projects/ai-finance-assistant">
                        View project
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </motion.section>
      </main>
    </Layout>
  );
};

export default Projects;

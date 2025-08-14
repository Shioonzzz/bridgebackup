import Layout from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { 
  Camera, 
  Mic, 
  Eye, 
  Ear, 
  CheckCircle,
  XCircle,
  Lightbulb,
  Zap
} from "lucide-react";

const FirstTimeOCRSTT = () => {
  const challenges = [
    {
      icon: <Camera className="h-5 w-5" />,
      title: "OCR Accuracy",
      challenge: "Receipt text recognition was inconsistent",
      solution: "Added image preprocessing and fallback prompts for manual entry"
    },
    {
      icon: <Mic className="h-5 w-5" />,
      title: "Voice Quality",
      challenge: "Background noise affecting speech-to-text accuracy", 
      solution: "Implemented Deepgram's noise reduction and confidence scoring"
    },
    {
      icon: <Eye className="h-5 w-5" />,
      title: "Image Quality",
      challenge: "Users sent blurry or poorly lit photos",
      solution: "Added preprocessing steps and user guidance for better photos"
    }
  ];

  const lessons = [
    "Test with real-world data, not perfect samples",
    "Always provide fallback options for failed recognition",
    "User education is as important as the technology",
    "Confidence scores help filter unreliable results",
    "Preprocessing improves accuracy significantly"
  ];

  return (
    <>
      <Helmet>
        <title>First Time Using OCR & STT for a Finance Flow | Journal</title>
        <meta name="description" content="Lessons learned from integrating OCR and speech-to-text into automated finance workflows. Real challenges and practical solutions." />
      </Helmet>

      <Layout>
        <main className="container mx-auto px-6 py-16 max-w-4xl">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="bg-gradient-to-r from-cyan-50 to-violet-50 dark:from-cyan-950 dark:to-violet-950">
                <Zap className="mr-2 h-3 w-3" />
                Learning Experience
              </Badge>
              <Badge variant="secondary">Jan 5, 2025</Badge>
            </div>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight mb-4">
              First Time Using OCR & STT for a Finance Flow
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Building my first finance automation with optical character recognition (OCR) and 
              speech-to-text (STT) was both exciting and humbling. Here's what I learned about 
              integrating these AI technologies into real-world workflows.
            </p>
          </motion.header>

          {/* The Challenge */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">The Challenge</h2>
            
            <Card>
              <CardContent className="pt-6">
                <p className="leading-relaxed mb-4">
                  I wanted to create a Telegram bot that could process expense entries in three ways:
                </p>
                <ul className="space-y-3 ml-6">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Text messages ("Spent $15 on lunch")</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Voice messages (spoken expense details)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Receipt photos (automatic text extraction)</span>
                  </li>
                </ul>
                <p className="leading-relaxed mt-4">
                  The goal was to make expense logging as frictionless as possible. In theory, 
                  OCR and STT would handle the heavy lifting. In practice, it was more complex.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {/* Major Challenges */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Major Challenges & Solutions</h2>
            
            <div className="space-y-6">
              {challenges.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary">
                          {item.icon}
                        </div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <XCircle className="h-4 w-4 text-red-500" />
                          <span className="font-medium text-sm">Challenge</span>
                        </div>
                        <p className="text-muted-foreground ml-6">{item.challenge}</p>
                      </div>
                      
                      <Separator />
                      
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm">Solution</span>
                        </div>
                        <p className="text-muted-foreground ml-6">{item.solution}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Technical Implementation */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Technical Implementation</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-primary" />
                    OCR with Tesseract
                  </CardTitle>
                  <CardDescription>
                    Processing receipt images in n8n workflows
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-muted-foreground">// n8n HTTP Request node</p>
                    <p>POST /tesseract/api</p>
                    <p className="text-muted-foreground">// Image preprocessing</p>
                    <p>contrast enhancement</p>
                    <p>noise reduction</p>
                    <p>text region detection</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Added confidence scoring to filter out unreliable text recognition results.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ear className="h-5 w-5 text-primary" />
                    STT with Deepgram
                  </CardTitle>
                  <CardDescription>
                    Converting voice messages to expense data
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-muted-foreground">// Deepgram API configuration</p>
                    <p>model: "nova-2"</p>
                    <p>language: "en-US"</p>
                    <p className="text-muted-foreground">// Enhanced features</p>
                    <p>punctuation: true</p>
                    <p>diarization: false</p>
                    <p>smart_format: true</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Smart formatting helped with currency amounts and merchant names automatically.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Key Lessons */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Key Lessons Learned</h2>
            
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <Lightbulb className="h-5 w-5" />
                  What I Wish I Knew Starting Out
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {lessons.map((lesson, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          {/* Results & Performance */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Results & Performance</h2>
            
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-green-600">85%</CardTitle>
                  <CardDescription>OCR accuracy on clear receipts</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Good lighting and clear text yielded reliable results
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-blue-600">92%</CardTitle>
                  <CardDescription>Speech-to-text accuracy</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Deepgram performed well with clear audio recordings
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-violet-600">3-5s</CardTitle>
                  <CardDescription>Average processing time</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Acceptable for most users, but room for optimization
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Conclusion */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20">
              <CardHeader>
                <CardTitle>Moving Forward</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed mb-4">
                  My first OCR and STT integration taught me that these technologies are powerful 
                  but require careful implementation. The key is setting realistic expectations 
                  and always providing fallback options.
                </p>
                <p className="leading-relaxed">
                  For my next project, I'll focus on better user onboarding and preprocessing 
                  to improve accuracy from the start. The automation works well when users 
                  understand how to provide quality input.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Overall success rate improved from 60% to 85% after implementing these lessons 
                  learned in the second iteration.
                </p>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </Layout>
    </>
  );
};

export default FirstTimeOCRSTT;

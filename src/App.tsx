import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import About from "./pages/About";
import Projects from "./pages/Projects";
import FinanceAssistant from "./pages/FinanceAssistant";
import AIFinanceAssistantOverview from "./pages/AIFinanceAssistantOverview";
import AIFinanceAssistantDemo from "./pages/projects/ai-finance-assistant-demo";
import Journal from "./pages/Journal";
import FinanceLoggingBot from "./pages/journal/finance-logging-bot";
import FormattingNumbersDates from "./pages/journal/formatting-numbers-dates";
import FirstTimeOCRSTT from "./pages/journal/first-time-ocr-stt";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/finance-assistant" element={<FinanceAssistant />} />
            <Route path="/projects/ai-finance-assistant" element={<AIFinanceAssistantOverview />} />
            <Route path="/projects/ai-finance-assistant/demo" element={<AIFinanceAssistantDemo />} />
            <Route path="/journal" element={<Journal />} />
            <Route
              path="/journal/finance-logging-bot"
              element={<FinanceLoggingBot />}
            />
            <Route
              path="/journal/formatting-numbers-dates"
              element={<FormattingNumbersDates />}
            />
            <Route
              path="/journal/first-time-ocr-stt"
              element={<FirstTimeOCRSTT />}
            />
            <Route path="/contact" element={<Contact />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;

import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import RequestForm from "@/components/RequestForm";
import Footer from "@/components/sections/Footer";

const Index = () => {
  const canonical = typeof window !== "undefined" ? window.location.href : "https://flowbridge.app/";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Is this SEO-friendly?", acceptedAnswer: { "@type": "Answer", text: "Yes. We set proper titles, meta tags, and a sitemap for search engines." } },
      { "@type": "Question", name: "How do you handle errors?", acceptedAnswer: { "@type": "Answer", text: "We validate with Zod, use a 10s timeout, and show clear success/error alerts." } },
      { "@type": "Question", name: "Can I change the webhook URL?", acceptedAnswer: { "@type": "Answer", text: "Yes. Set VITE_N8N_WEBHOOK_URL in your environment." } },
      { "@type": "Question", name: "Is the form accessible?", acceptedAnswer: { "@type": "Answer", text: "We provide labels, validation messages, aria attributes, and keyboard-friendly controls." } },
      { "@type": "Question", name: "Dark mode?", acceptedAnswer: { "@type": "Answer", text: "Automatic dark mode support using the Tailwind design tokens." } },
    ],
  } as const;

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>FlowBridge — Automate website-to-n8n requests</title>
        <meta name="description" content="Submit requests from your website to n8n with robust validation, great UX, and modern SEO." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="FlowBridge — Automate website-to-n8n requests" />
        <meta property="og:description" content="Submit requests from your website to n8n with robust validation and great UX." />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <RequestForm />
      <FAQ />
      <Footer />

      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ background: "radial-gradient(80rem 80rem at 50% -10%, hsl(var(--brand-start)/0.12), transparent)" }}
      />
    </main>
  );
};

export default Index;

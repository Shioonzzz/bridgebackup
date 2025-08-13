import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  const onCTAClick = () => {
    const el = document.getElementById("request-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[hsl(var(--brand-start)/0.08)] to-transparent" />
      <div className="container mx-auto px-6 pt-20 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-6xl font-bold tracking-tight"
        >
          FlowBridge
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 text-lg md:text-xl text-muted-foreground"
        >
          Connect your website requests to powerful n8n workflows — fast, secure, and scalable.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <Button variant="hero" size="lg" onClick={onCTAClick} aria-label="Scroll to request form">
            Submit a Request
          </Button>
          <Button variant="secondary" size="lg" asChild aria-label="Open authentication page">
            <Link to="/auth">Log in</Link>
          </Button>
          <a href="#how-it-works" className="story-link text-sm">See how it works</a>
        </motion.div>
      </div>
    </header>
  );
};

export default Hero;

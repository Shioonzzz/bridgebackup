import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Send, Cog } from "lucide-react";

const steps = [
  { icon: FileText, title: "Fill the form", desc: "Provide your details and request." },
  { icon: Send, title: "Sent to n8n", desc: "We POST the request to your webhook." },
  { icon: Cog, title: "n8n processes", desc: "Your workflow runs and responds." },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container mx-auto px-6 py-16" aria-labelledby="how-heading">
      <h2 id="how-heading" className="text-3xl font-bold text-center mb-10">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map(({ icon: Icon, title, desc }, idx) => (
          <motion.div key={title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: idx * 0.05 }}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-md flex items-center justify-center bg-secondary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;

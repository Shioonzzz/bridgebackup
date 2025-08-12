import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Rocket, GitMerge } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure by design",
    desc: "Privacy-first with clear consent. No data selling, ever.",
  },
  {
    icon: Rocket,
    title: "Fast and reliable",
    desc: "Optimized SPA with modern tooling for top Lighthouse scores.",
  },
  {
    icon: GitMerge,
    title: "Natively connected",
    desc: "Seamlessly posts to your n8n workflows with robust error handling.",
  },
];

const Features = () => {
  return (
    <section className="container mx-auto px-6 py-16" aria-labelledby="features-heading">
      <h2 id="features-heading" className="text-3xl font-bold text-center mb-10">Why FlowBridge</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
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

export default Features;

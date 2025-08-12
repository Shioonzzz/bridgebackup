import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  { name: "Alex R.", role: "Ops Lead", quote: "FlowBridge made our request intake seamless." },
  { name: "Priya S.", role: "Founder", quote: "Set up in minutes and it just works." },
  { name: "Marco D.", role: "CTO", quote: "Clean architecture and clear validation." },
];

const Testimonials = () => {
  return (
    <section className="container mx-auto px-6 py-16" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-3xl font-bold text-center mb-10">What Users Say</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Card className="h-full">
              <CardContent className="pt-6">
                <p className="italic">“{t.quote}”</p>
                <p className="mt-3 text-sm text-muted-foreground">{t.name} — {t.role}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

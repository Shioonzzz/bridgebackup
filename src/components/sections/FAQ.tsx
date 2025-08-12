import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Is this SEO-friendly?", a: "Yes. We set proper titles, meta tags, and a sitemap for search engines." },
  { q: "How do you handle errors?", a: "We validate with Zod, use a 10s timeout, and show clear success/error alerts." },
  { q: "Can I change the webhook URL?", a: "Yes. Set VITE_N8N_WEBHOOK_URL in your environment." },
  { q: "Is the form accessible?", a: "We provide labels, validation messages, aria attributes, and keyboard-friendly controls." },
  { q: "Dark mode?", a: "Automatic dark mode support using the Tailwind design tokens." },
];

const FAQ = () => {
  return (
    <section className="container mx-auto px-6 py-16" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-3xl font-bold text-center mb-8">FAQ</h2>
      <div className="mx-auto max-w-2xl">
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;

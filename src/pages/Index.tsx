import Layout from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  const canonical = typeof window !== "undefined" ? window.location.href : "https://example.com/";
  return (
    <Layout>
      <main className="min-h-screen">
        <Helmet>
          <title>Ariyanto Catur Pamungkas</title>
          <meta
            name="description"
            content="Portfolio of Ariyanto Catur Pamungkas, a non-code automation specialist."
          />
          <link rel="canonical" href={canonical} />
        </Helmet>
        <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden text-center">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 via-background to-background dark:from-primary/10" />
          <h1 className="text-4xl font-heading font-bold tracking-tight md:text-6xl">
            Ariyanto Catur Pamungkas
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Non-Code Automation Specialist (n8n, Telegram, Google Sheets)
          </p>
          <p className="mt-2 text-muted-foreground">
            Building no-code workflows for efficient work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/journal">Read Journal</Link>
            </Button>
          </div>
        </section>
        <section className="container mx-auto px-6 py-16">
          <h2 className="mb-6 text-2xl font-heading font-semibold">Featured Project</h2>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-heading font-semibold">AI Finance Assistant via Telegram</h3>
            <p className="mt-2 text-muted-foreground">
              Automated finance logging bot using n8n, OCR, STT, and Google Sheets.
            </p>
            <Button className="mt-4" asChild>
              <Link to="/projects/finance-assistant">Read case study</Link>
            </Button>
          </div>
        </section>
        <section className="container mx-auto px-6 pb-24">
          <h2 className="mb-6 text-2xl font-heading font-semibold">Latest Journal</h2>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-heading font-semibold">
              Building a Finance Logging Bot Without Code (n8n + Telegram)
            </h3>
            <p className="mt-2 text-muted-foreground">
              How I built a finance logging bot using n8n and Telegram.
            </p>
            <Button className="mt-4" variant="secondary" asChild>
              <Link to="/journal">Read more</Link>
            </Button>
          </div>
          <div className="mt-6">
            <a href="/cv.pdf" className="text-primary underline">
              Download CV
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default Index;

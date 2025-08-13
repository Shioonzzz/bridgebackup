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
        <section className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl font-heading font-bold md:text-6xl">Ariyanto Catur Pamungkas</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Non-Code Automation Specialist (n8n, Telegram, Google Sheets)
          </p>
          <p className="mt-2 text-lg text-muted-foreground">Building no-code workflows for efficient work.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild>
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/journal">Read Journal</Link>
            </Button>
          </div>
        </section>
        <section className="container mx-auto px-6 py-16">
          <h2 className="mb-4 text-2xl font-heading font-semibold">Featured Project</h2>
          <div className="rounded border p-6">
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
          <h2 className="mb-4 text-2xl font-heading font-semibold">Latest Journal</h2>
          <div className="rounded border p-6">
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
            <a href="/cv.pdf" className="text-indigo-600 underline">
              Download CV
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default Index;

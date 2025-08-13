import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24">
        <h1 className="mb-8 text-3xl font-heading font-bold">Projects</h1>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded border p-4">
            <h2 className="text-xl font-heading font-semibold">AI Finance Assistant via Telegram</h2>
            <p className="mb-4 text-muted-foreground">
              Automated finance logging bot using n8n, OCR, STT, and Google Sheets.
            </p>
            <Link to="/projects/finance-assistant" className="text-indigo-600 underline">
              View Case Study
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Projects;

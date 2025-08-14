import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24">
        <h1 className="mb-8 text-3xl font-heading font-bold">Projects</h1>
        <div className="max-w-2xl mx-auto">
          <div className="rounded border p-6">
            <h2 className="text-xl font-heading font-semibold">AI Finance Assistant via Telegram</h2>
            <p className="mb-4 text-muted-foreground">
              Automated finance logging bot using n8n, OCR, STT, and Google Sheets.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/projects/ai-finance-assistant" className="text-indigo-600 underline">
                View Case Study
              </Link>
              <a
                href="https://t.me/Aiagent_assitance_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline"
              >
                Try Telegram Bot
              </a>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Projects;

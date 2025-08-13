import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const FinanceAssistant = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24 space-y-6">
        <h1 className="text-3xl font-heading font-bold">AI Finance Assistant via Telegram</h1>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Problem</h2>
          <p className="mt-2">Manual finance records are time-consuming.</p>
        </section>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Solution</h2>
          <p className="mt-2">n8n workflow for input via text, voice, or photo.</p>
        </section>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Process</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Telegram trigger</li>
            <li>OCR/STT</li>
            <li>Classification</li>
            <li>Google Sheets</li>
            <li>Reply</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Impact</h2>
          <p className="mt-2">Faster logging, fewer errors, concise records.</p>
        </section>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Tech Stack</h2>
          <p className="mt-2">n8n, Tesseract, Deepgram, Google Sheets</p>
        </section>
        <section>
          <h2 className="text-2xl font-heading font-semibold">Demo</h2>
          <a
            href="https://t.me/7733603930"
            className="mt-2 inline-block text-indigo-600 underline"
          >
            Try the Telegram demo
          </a>
        </section>
        <Link to="/projects" className="text-indigo-600 underline">
          ← Back to projects
        </Link>
      </main>
    </Layout>
  );
};

export default FinanceAssistant;

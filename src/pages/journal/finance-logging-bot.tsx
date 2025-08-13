import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const FinanceLoggingBot = () => (
  <Layout>
    <main className="container mx-auto px-6 py-24 space-y-6">
      <h1 className="text-3xl font-heading font-bold">Building a Finance Logging Bot Without Code (n8n + Telegram)</h1>
      <p>
        This project shows how to combine n8n and Telegram to capture expenses via
        text, voice, or photos. The workflow uses OCR and speech-to-text to turn
        messages into structured records in Google Sheets.
      </p>
      <p>
        The assistant replies with a concise confirmation so you can keep logging
        your finances on the go.
      </p>
      <Link to="/journal" className="text-indigo-600 underline">
        ← Back to journal
      </Link>
    </main>
  </Layout>
);

export default FinanceLoggingBot;

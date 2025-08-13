import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "Building a Finance Logging Bot Without Code (n8n + Telegram)",
    description: "How I built a finance logging bot using n8n and Telegram.",
    slug: "finance-logging-bot",
  },
  {
    title: "Formatting Numbers & Dates for Automated Google Sheets",
    description: "Tips for keeping Google Sheets data tidy in automations.",
    slug: "formatting-numbers-dates",
  },
  {
    title: "First Time Using OCR & STT for a Finance Flow",
    description: "Lessons learned from integrating OCR and speech-to-text.",
    slug: "first-time-ocr-stt",
  },
];

const Journal = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24">
        <h1 className="mb-8 text-3xl font-heading font-bold">Journal</h1>
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.slug} className="rounded border p-4">
              <h2 className="text-xl font-heading font-semibold">{post.title}</h2>
              <p className="text-muted-foreground">{post.description}</p>
              <Link
                to={`/journal/${post.slug}`}
                className="text-indigo-600 underline"
              >
                Read more
              </Link>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
};

export default Journal;

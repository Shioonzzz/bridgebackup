import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24">
        <h1 className="mb-8 text-3xl font-heading font-bold">About Me</h1>
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <img
            src="/placeholder.svg"
            alt="Ariyanto Catur Pamungkas"
            className="h-48 w-48 rounded-full object-cover"
          />
          <div>
            <p className="mb-4 max-w-prose">
              I am Ariyanto Catur Pamungkas, a non-code automation specialist focusing on n8n, Telegram,
              and Google Sheets to build efficient workflows.
            </p>
            <ul className="mb-4 list-disc pl-5">
              <li>Discipline</li>
              <li>Detail-oriented</li>
              <li>Kaizen mindset</li>
            </ul>
            <div className="flex gap-4">
              <a href="/cv.pdf" className="text-indigo-600 underline">
                Download CV
              </a>
              <Link to="/contact" className="text-indigo-600 underline">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default About;

import Layout from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <Layout>
      <main className="container mx-auto px-6 py-24">
        <h1 className="mb-8 text-3xl font-heading font-bold">Contact</h1>
        <div className="space-y-4">
          <p>
            Email: <a href="mailto:Bejobinggo21@gmail.com" className="text-indigo-600 underline">Bejobinggo21@gmail.com</a>
          </p>
          <p>
            LinkedIn: <a href="https://linkedin.com/in/bejo-binggo-808464343/" className="text-indigo-600 underline">linkedin.com/in/bejo-binggo-808464343/</a>
          </p>
          <p>
            GitHub: <a href="https://github.com/Shioonzzz/bridge-request-flow" className="text-indigo-600 underline">github.com/Shioonzzz/bridge-request-flow</a>
          </p>
          <p>
            Instagram: <a href="https://instagram.com/ariyanto_catur.p" className="text-indigo-600 underline">@ariyanto_catur.p</a>
          </p>
        </div>
        <form className="mt-8 max-w-md space-y-4">
          <Input placeholder="Name" />
          <Input type="email" placeholder="Email" />
          <Textarea placeholder="Message" />
          <Button type="submit">Send</Button>
        </form>
      </main>
    </Layout>
  );
};

export default Contact;

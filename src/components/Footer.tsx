const Footer = () => {
  return (
    <footer className="mt-12 border-t bg-muted/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 text-sm md:flex-row">
        <div className="font-medium">
          © {new Date().getFullYear()} Ariyanto Catur Pamungkas
        </div>
        <div className="flex gap-4 text-muted-foreground">
          <a
            href="mailto:Bejobinggo21@gmail.com"
            className="transition-colors hover:text-primary"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/bejo-binggo-808464343/"
            className="transition-colors hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Shioonzzz/bridge-request-flow"
            className="transition-colors hover:text-primary"
          >
            GitHub
          </a>
          <a
            href="https://instagram.com/ariyanto_catur.p"
            className="transition-colors hover:text-primary"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

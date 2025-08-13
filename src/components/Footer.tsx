const Footer = () => {
  return (
    <footer className="border-t mt-12">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 text-sm md:flex-row">
        <div>© {new Date().getFullYear()} Ariyanto Catur Pamungkas</div>
        <div className="flex gap-4">
          <a href="mailto:Bejobinggo21@gmail.com" className="hover:underline">
            Email
          </a>
          <a href="https://linkedin.com/in/bejo-binggo-808464343/" className="hover:underline">
            LinkedIn
          </a>
          <a href="https://github.com/Shioonzzz/bridge-request-flow" className="hover:underline">
            GitHub
          </a>
          <a href="https://instagram.com/ariyanto_catur.p" className="hover:underline">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">© {new Date().getFullYear()} FlowBridge</div>
        <nav className="flex items-center gap-6 text-sm">
          <a href="mailto:hello@flowbridge.app" className="story-link">hello@flowbridge.app</a>
          <Link to="/privacy-policy" className="story-link">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

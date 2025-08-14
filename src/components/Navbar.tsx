import { Link } from "react-router-dom";
import ModeToggle from "@/components/ModeToggle";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm shadow-soft">
      <div className="modern-container flex items-center justify-between py-4">
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-tight hover:text-primary transition-colors"
        >
          Ariyanto Catur Pamungkas
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/about"
            className="modern-link"
          >
            Work
          </Link>
          <Link
            to="/projects"
            className="modern-link"
          >
            Projects
          </Link>
          <Link
            to="/journal"
            className="modern-link"
          >
            Writing
          </Link>
          <Link
            to="/contact"
            className="modern-link"
          >
            Contact
          </Link>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

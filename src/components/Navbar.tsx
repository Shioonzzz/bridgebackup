import { Link } from "react-router-dom";
import ModeToggle from "@/components/ModeToggle";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-tight"
        >
          Ariyanto Catur Pamungkas
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/about"
            className="transition-colors hover:text-primary"
          >
            About
          </Link>
          <Link
            to="/projects"
            className="transition-colors hover:text-primary"
          >
            Projects
          </Link>
          <Link
            to="/journal"
            className="transition-colors hover:text-primary"
          >
            Journal
          </Link>
          <Link
            to="/contact"
            className="transition-colors hover:text-primary"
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

import { Link } from "react-router-dom";
import ModeToggle from "@/components/ModeToggle";

const Navbar = () => {
  return (
    <nav className="border-b">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="font-heading text-lg font-bold">
          Ariyanto Catur Pamungkas
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <Link to="/projects" className="hover:underline">
            Projects
          </Link>
          <Link to="/journal" className="hover:underline">
            Journal
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

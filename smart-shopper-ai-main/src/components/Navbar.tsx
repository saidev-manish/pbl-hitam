import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  showAdmin?: boolean;
}

const Navbar = ({ showAdmin = true }: NavbarProps) => {
  return (
    <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <Zap className="h-6 w-6 text-primary" />
          <span>Flash AI</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/products">
            <Button variant="ghost" size="sm">Products</Button>
          </Link>
          {showAdmin && (
            <Link to="/login">
              <Button variant="outline" size="sm">Admin</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from 'react-router';
import { Newspaper } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
        <div className="flex items-center space-x-2">
          <Newspaper className="h-5 w-5" />
          <span className="font-bold text-sm">News Portal</span>
        </div>
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built for learning multi-role authentication & authorization.
        </p>
        <nav className="flex items-center space-x-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <Link to="/login" className="hover:text-foreground">
            Login
          </Link>
        </nav>
      </div>
    </footer>
  );
}

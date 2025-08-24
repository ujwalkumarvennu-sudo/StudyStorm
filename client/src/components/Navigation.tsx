import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => location === path;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/mindmap", label: "Mind Maps" },
    { href: "/flashcards", label: "Flashcards" },
    { href: "/notes", label: "Quick Notes" },
    { href: "/quizzes", label: "Quizzes" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="bg-study-gray border-b border-study-muted sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" data-testid="logo-link">
            <div className="flex items-center space-x-2">
              <Zap className="text-study-yellow text-2xl" />
              <span className="text-xl font-bold">Study Storm</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <span
                  className={`hover:text-study-yellow transition-colors ${
                    isActive(link.href) ? "text-study-yellow" : "text-white"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" data-testid="button-login">
              <Button variant="ghost" className="text-white hover:text-study-yellow">
                Login
              </Button>
            </Link>
            <Link href="/signup" data-testid="button-signup">
              <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-study-muted pt-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <span
                    className={`hover:text-study-yellow transition-colors ${
                      isActive(link.href) ? "text-study-yellow" : "text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-3 border-t border-study-muted">
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} data-testid="mobile-button-login">
                  <Button variant="ghost" className="w-full text-white hover:text-study-yellow mb-2">
                    Login
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)} data-testid="mobile-button-signup">
                  <Button className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

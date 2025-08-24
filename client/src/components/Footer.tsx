import { Link } from "wouter";
import { Zap, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-study-gray border-t border-study-muted py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="text-study-yellow text-2xl" />
              <span className="text-xl font-bold">Study Storm</span>
            </div>
            <p className="text-study-muted mb-4">
              Your ultimate exam preparation companion. Study smarter, not harder.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-study-muted hover:text-study-yellow transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-study-muted hover:text-study-yellow transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-study-muted hover:text-study-yellow transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-study-muted hover:text-study-yellow transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-study-muted">
              <li>
                <Link href="/mindmap" data-testid="footer-mindmap">
                  <span className="hover:text-study-yellow transition-colors">Mind Mapping</span>
                </Link>
              </li>
              <li>
                <Link href="/flashcards" data-testid="footer-flashcards">
                  <span className="hover:text-study-yellow transition-colors">Flashcards</span>
                </Link>
              </li>
              <li>
                <Link href="/notes" data-testid="footer-notes">
                  <span className="hover:text-study-yellow transition-colors">Quick Notes</span>
                </Link>
              </li>
              <li>
                <Link href="/quizzes" data-testid="footer-quizzes">
                  <span className="hover:text-study-yellow transition-colors">Quizzes</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-study-muted">
              <li>
                <Link href="/about" data-testid="footer-about">
                  <span className="hover:text-study-yellow transition-colors">About Us</span>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-careers">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-press">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-blog">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-study-muted">
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-help">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-privacy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-study-yellow transition-colors" data-testid="footer-terms">
                  Terms of Service
                </a>
              </li>
              <li>
                <Link href="/about" data-testid="footer-contact">
                  <span className="hover:text-study-yellow transition-colors">Contact</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-study-muted mt-8 pt-8 text-center">
          <p className="text-study-muted">
            &copy; 2024 Study Storm. All rights reserved. Built with ❤️ for students everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}

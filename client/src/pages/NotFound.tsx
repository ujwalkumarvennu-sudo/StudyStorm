import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, Home, Search, Book, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-20 text-center min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <GraduationCap className="text-study-yellow text-8xl mb-6 mx-auto" />
          <h1 className="text-6xl font-bold mb-4" data-testid="text-404-code">404</h1>
          <h2 className="text-3xl font-semibold mb-6" data-testid="text-404-title">Oops! This page skipped class!</h2>
          <p className="text-xl text-study-muted mb-8" data-testid="text-404-description">
            Looks like this page didn't do its homework and got lost. 
            Don't worry, even the best students sometimes take wrong turns!
          </p>
        </div>
        
        <div className="bg-study-gray rounded-lg p-8 mb-8">
          <h3 className="text-xl font-semibold mb-4" data-testid="text-what-you-can-do">What you can do:</h3>
          <div className="grid md:grid-cols-2 gap-4 text-left">
            <div className="flex items-center">
              <Home className="text-study-yellow mr-3" />
              <span>Go back to homepage</span>
            </div>
            <div className="flex items-center">
              <Search className="text-study-yellow mr-3" />
              <span>Search for what you need</span>
            </div>
            <div className="flex items-center">
              <Book className="text-study-yellow mr-3" />
              <span>Browse our study tools</span>
            </div>
            <div className="flex items-center">
              <HelpCircle className="text-study-yellow mr-3" />
              <span>Contact our support team</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Link href="/" data-testid="button-back-home">
            <Button className="bg-study-yellow text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div className="space-x-4">
            <Link href="/about" data-testid="button-contact-support">
              <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted">
                Contact Support
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="border-study-muted text-white hover:bg-study-muted"
              onClick={() => window.history.back()}
              data-testid="button-go-back"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

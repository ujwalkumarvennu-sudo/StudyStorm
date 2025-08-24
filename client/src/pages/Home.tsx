import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, GitBranch, Copy, StickyNote, HelpCircle } from "lucide-react";

export default function Home() {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="animate-fadeIn">
          <Zap className="text-study-yellow text-6xl mb-6 mx-auto" />
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="text-hero-title">
            Study Storm
          </h1>
          <p className="text-xl md:text-2xl text-study-muted mb-8" data-testid="text-hero-subtitle">
            Your Ultimate Exam Preparation Companion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link href="/signup" data-testid="button-get-started">
              <Button className="bg-study-yellow text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
                Get Started Free
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-2 border-study-yellow text-study-yellow px-8 py-4 rounded-lg font-semibold text-lg hover:bg-study-yellow hover:text-black transition-all transform hover:scale-105"
              onClick={scrollToFeatures}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16" data-testid="text-features-title">
          Powerful Study Tools
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-study-gray p-8 rounded-xl text-center hover:bg-opacity-80 transition-all transform hover:scale-105 animate-slideUp">
            <Link href="/MindMapping" data-testid="Mind Mapping Page"></Link>
            <GitBranch className="text-study-yellow text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-4" data-testid="text-feature-mindmap-title">
              Mind Mapping
            </h3>
            <p className="text-study-muted" data-testid="text-feature-mindmap-desc">
              Create visual connections between concepts with our intuitive mind mapping tool.
            </p>
          </div>
          <div className="bg-study-gray p-8 rounded-xl text-center hover:bg-opacity-80 transition-all transform hover:scale-105 animate-slideUp" style={{ animationDelay: "0.1s" }}>
            <Copy className="text-study-yellow text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-4" data-testid="text-feature-flashcards-title">
              Flashcards
            </h3>
            <p className="text-study-muted" data-testid="text-feature-flashcards-desc">
              Master any subject with smart flashcards that adapt to your learning pace.
            </p>
          </div>
          <div className="bg-study-gray p-8 rounded-xl text-center hover:bg-opacity-80 transition-all transform hover:scale-105 animate-slideUp" style={{ animationDelay: "0.2s" }}>
            <StickyNote className="text-study-yellow text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-4" data-testid="text-feature-notes-title">
              Quick Notes
            </h3>
            <p className="text-study-muted" data-testid="text-feature-notes-desc">
              Capture and organize your thoughts with our beautiful note-taking system.
            </p>
          </div>
          <div className="bg-study-gray p-8 rounded-xl text-center hover:bg-opacity-80 transition-all transform hover:scale-105 animate-slideUp" style={{ animationDelay: "0.3s" }}>
            <HelpCircle className="text-study-yellow text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-4" data-testid="text-feature-quizzes-title">
              Quizzes
            </h3>
            <p className="text-study-muted" data-testid="text-feature-quizzes-desc">
              Test your knowledge with customizable quizzes and track your progress.
            </p>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-study-gray py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8" data-testid="text-about-preview-title">
            Built by Students, for Students
          </h2>
          <p className="text-xl text-study-muted mb-8 max-w-2xl mx-auto" data-testid="text-about-preview-desc">
            We understand the challenges of modern education. Study Storm was created to help students like you succeed with tools designed around how you actually learn.
          </p>
          <Link href="/about" data-testid="button-learn-story">
            <Button className="bg-study-yellow text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105">
              Learn Our Story
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-study-yellow text-black py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-cta-title">
            Ready to Transform Your Study Experience?
          </h2>
          <p className="text-lg mb-8" data-testid="text-cta-desc">
            Join thousands of students who are already studying smarter, not harder.
          </p>
          <Link href="/signup" data-testid="button-start-journey">
            <Button className="bg-black text-study-yellow px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all transform hover:scale-105">
              Start Your Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

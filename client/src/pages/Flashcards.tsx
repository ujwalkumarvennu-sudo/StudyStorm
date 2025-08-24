import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft, ArrowRight, X, Circle, Check } from "lucide-react";

export default function Flashcards() {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Flashcards</h1>
        <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="button-create-set">
          <Plus className="w-4 h-4 mr-2" />
          Create Set
        </Button>
      </div>

      {/* Topic Selector */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          <Button className="bg-study-yellow text-black font-semibold" data-testid="topic-all">All Topics</Button>
          <Button variant="outline" className="bg-study-gray text-white hover:bg-study-muted" data-testid="topic-biology">Biology</Button>
          <Button variant="outline" className="bg-study-gray text-white hover:bg-study-muted" data-testid="topic-history">History</Button>
          <Button variant="outline" className="bg-study-gray text-white hover:bg-study-muted" data-testid="topic-math">Mathematics</Button>
          <Button variant="outline" className="bg-study-gray text-white hover:bg-study-muted" data-testid="topic-chemistry">Chemistry</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Flashcard Display */}
        <div className="lg:col-span-2">
          <div className={`card-flip h-80 mb-6 ${isFlipped ? 'flipped' : ''}`} onClick={flipCard} data-testid="flashcard">
            <div className="card-flip-inner cursor-pointer">
              <div className="card-flip-front bg-study-gray border-2 border-study-yellow">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-4" data-testid="text-question-label">Question</h3>
                  <p className="text-lg" data-testid="text-question">What is the powerhouse of the cell?</p>
                </div>
              </div>
              <div className="card-flip-back bg-study-yellow text-black">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-4" data-testid="text-answer-label">Answer</h3>
                  <p className="text-lg" data-testid="text-answer">Mitochondria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="bg-study-gray p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" data-testid="text-progress-title">Progress</h3>
              <span className="text-study-yellow font-semibold" data-testid="text-progress-count">7/20</span>
            </div>
            <div className="w-full bg-study-muted rounded-full h-2 mb-4">
              <div className="bg-study-yellow h-2 rounded-full" style={{ width: "35%" }}></div>
            </div>
            <div className="flex justify-between text-sm text-study-muted">
              <span>Easy: <span className="text-green-400" data-testid="text-progress-easy">3</span></span>
              <span>Medium: <span className="text-yellow-400" data-testid="text-progress-medium">2</span></span>
              <span>Hard: <span className="text-red-400" data-testid="text-progress-hard">2</span></span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-previous">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <div className="flex gap-3">
              <Button className="bg-red-500 hover:bg-red-600" title="Hard" data-testid="button-hard">
                <X className="w-4 h-4" />
              </Button>
              <Button className="bg-yellow-500 text-black hover:bg-yellow-600" title="Medium" data-testid="button-medium">
                <Circle className="w-4 h-4" />
              </Button>
              <Button className="bg-green-500 hover:bg-green-600" title="Easy" data-testid="button-easy">
                <Check className="w-4 h-4" />
              </Button>
            </div>
            <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="button-next">
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Flashcard Sets */}
        <div className="lg:col-span-1">
          <h3 className="text-xl font-semibold mb-4" data-testid="text-sets-title">Your Sets</h3>
          <div className="space-y-4">
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer border-l-4 border-study-yellow" data-testid="set-biology">
              <h4 className="font-semibold">Biology Basics</h4>
              <p className="text-sm text-study-muted">25 cards</p>
              <div className="flex items-center mt-2">
                <div className="w-full bg-study-muted rounded-full h-1">
                  <div className="bg-study-yellow h-1 rounded-full" style={{ width: "60%" }}></div>
                </div>
                <span className="text-xs text-study-muted ml-2">60%</span>
              </div>
            </div>
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="set-history">
              <h4 className="font-semibold">History Dates</h4>
              <p className="text-sm text-study-muted">15 cards</p>
              <div className="flex items-center mt-2">
                <div className="w-full bg-study-muted rounded-full h-1">
                  <div className="bg-study-yellow h-1 rounded-full" style={{ width: "30%" }}></div>
                </div>
                <span className="text-xs text-study-muted ml-2">30%</span>
              </div>
            </div>
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="set-math">
              <h4 className="font-semibold">Math Formulas</h4>
              <p className="text-sm text-study-muted">30 cards</p>
              <div className="flex items-center mt-2">
                <div className="w-full bg-study-muted rounded-full h-1">
                  <div className="bg-study-yellow h-1 rounded-full" style={{ width: "80%" }}></div>
                </div>
                <span className="text-xs text-study-muted ml-2">80%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Plus, ArrowLeft, ArrowRight, Flag, EyeOff } from "lucide-react";

export default function Quizzes() {
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Quizzes</h1>
        <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="button-create-quiz">
          <Plus className="w-4 h-4 mr-2" />
          Create Quiz
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quiz Interface */}
        <div className="lg:col-span-2">
          {/* Progress Bar */}
          <div className="bg-study-gray p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" data-testid="text-quiz-title">Biology Quiz #1</h3>
              <span className="text-study-yellow font-semibold" data-testid="text-quiz-progress">5/10</span>
            </div>
            <div className="w-full bg-study-muted rounded-full h-2 mb-2">
              <div className="bg-study-yellow h-2 rounded-full transition-all duration-300" style={{ width: "50%" }}></div>
            </div>
            <div className="flex justify-between text-sm text-study-muted">
              <span>Time remaining: <span className="text-study-yellow" data-testid="text-time-remaining">08:45</span></span>
              <span>Score: <span className="text-green-400" data-testid="text-quiz-score">80%</span></span>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-study-gray p-8 rounded-lg mb-6">
            <div className="mb-6">
              <span className="bg-study-yellow text-black px-3 py-1 rounded-full text-sm font-semibold" data-testid="badge-question-type">
                Multiple Choice
              </span>
            </div>
            <h2 className="text-xl font-semibold mb-6" data-testid="text-question">
              Which organelle is responsible for cellular respiration?
            </h2>

            <RadioGroup defaultValue="" className="space-y-4">
              <div className="flex items-center p-4 bg-study-dark rounded-lg border border-study-muted hover:border-study-yellow transition-all cursor-pointer">
                <RadioGroupItem value="a" id="option-a" className="mr-4 text-study-yellow" />
                <Label htmlFor="option-a" className="cursor-pointer" data-testid="option-a">Nucleus</Label>
              </div>
              <div className="flex items-center p-4 bg-study-dark rounded-lg border border-study-muted hover:border-study-yellow transition-all cursor-pointer">
                <RadioGroupItem value="b" id="option-b" className="mr-4 text-study-yellow" />
                <Label htmlFor="option-b" className="cursor-pointer" data-testid="option-b">Mitochondria</Label>
              </div>
              <div className="flex items-center p-4 bg-study-dark rounded-lg border border-study-muted hover:border-study-yellow transition-all cursor-pointer">
                <RadioGroupItem value="c" id="option-c" className="mr-4 text-study-yellow" />
                <Label htmlFor="option-c" className="cursor-pointer" data-testid="option-c">Chloroplast</Label>
              </div>
              <div className="flex items-center p-4 bg-study-dark rounded-lg border border-study-muted hover:border-study-yellow transition-all cursor-pointer">
                <RadioGroupItem value="d" id="option-d" className="mr-4 text-study-yellow" />
                <Label htmlFor="option-d" className="cursor-pointer" data-testid="option-d">Ribosome</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-previous">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <div className="flex gap-3">
              <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-flag">
                <Flag className="w-4 h-4 mr-2" />
                Flag
              </Button>
              <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-skip">
                <EyeOff className="w-4 h-4 mr-2" />
                Skip
              </Button>
            </div>
            <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="button-next">
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Quiz Sidebar */}
        <div className="lg:col-span-1">
          {/* Question Navigator */}
          <div className="bg-study-gray p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold mb-4" data-testid="text-questions-title">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              <Button size="sm" className="w-10 h-10 bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="question-1">1</Button>
              <Button size="sm" className="w-10 h-10 bg-green-500 text-white hover:bg-green-600 font-semibold" data-testid="question-2">2</Button>
              <Button size="sm" className="w-10 h-10 bg-green-500 text-white hover:bg-green-600 font-semibold" data-testid="question-3">3</Button>
              <Button size="sm" className="w-10 h-10 bg-green-500 text-white hover:bg-green-600 font-semibold" data-testid="question-4">4</Button>
              <Button size="sm" className="w-10 h-10 bg-red-500 text-white hover:bg-red-600 font-semibold" data-testid="question-5">5</Button>
              <Button size="sm" variant="outline" className="w-10 h-10 bg-study-muted text-white hover:bg-study-yellow hover:text-black font-semibold" data-testid="question-6">6</Button>
              <Button size="sm" variant="outline" className="w-10 h-10 bg-study-muted text-white hover:bg-study-yellow hover:text-black font-semibold" data-testid="question-7">7</Button>
              <Button size="sm" variant="outline" className="w-10 h-10 bg-study-muted text-white hover:bg-study-yellow hover:text-black font-semibold" data-testid="question-8">8</Button>
              <Button size="sm" variant="outline" className="w-10 h-10 bg-study-muted text-white hover:bg-study-yellow hover:text-black font-semibold" data-testid="question-9">9</Button>
              <Button size="sm" variant="outline" className="w-10 h-10 bg-study-muted text-white hover:bg-study-yellow hover:text-black font-semibold" data-testid="question-10">10</Button>
            </div>
            <div className="mt-4 text-sm space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-study-yellow rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span>Flagged</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-study-muted rounded"></div>
                <span>Not answered</span>
              </div>
            </div>
          </div>

          {/* Available Quizzes */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-available-title">Available Quizzes</h3>
            <div className="space-y-3">
              <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer border-l-4 border-study-yellow" data-testid="quiz-biology-1">
                <h4 className="font-semibold">Biology Quiz #1</h4>
                <p className="text-sm text-study-muted">10 questions • 15 min</p>
                <p className="text-xs text-green-400 mt-1">In Progress</p>
              </div>
              <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="quiz-history-2">
                <h4 className="font-semibold">History Quiz #2</h4>
                <p className="text-sm text-study-muted">15 questions • 20 min</p>
                <p className="text-xs text-study-muted mt-1">Not started</p>
              </div>
              <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="quiz-math-practice">
                <h4 className="font-semibold">Math Practice</h4>
                <p className="text-sm text-study-muted">8 questions • 12 min</p>
                <p className="text-xs text-blue-400 mt-1">Completed: 85%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Award, Target, RefreshCw } from "lucide-react";

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen = ({ score, totalQuestions, onRestart }: ResultsScreenProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceMessage = () => {
    if (percentage >= 90) return { message: "Outstanding!", color: "text-white" };
    if (percentage >= 70) return { message: "Great Job!",  color: "text-green-400" };
    if (percentage >= 50) return { message: "Good Effort!", color: "text-blue-400" };
    return { message: "Keep Practicing!", color: "text-secondary" };
  };
  
  const performance = getPerformanceMessage();
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="glass-effect border-2 border-primary/20 p-8 md:p-12 max-w-2xl w-full animate-scale-in">
        <div className="text-center space-y-6">
          <div className="inline-block p-4 success-gradient rounded-full mb-4 animate-bounce-in">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          
          
          <h2 className="text-3xl md:text-4xl font-bold">
            {performance.message}
          </h2>
          
          <div className="text-6xl md:text-8xl font-bold quiz-gradient bg-clip-text text-transparent py-4">
            {percentage}%
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6">
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <Target className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold">{score}</span>
              <span className="text-sm text-muted-foreground">Correct Answers</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <Award className="w-8 h-8 text-secondary" />
              <span className="text-2xl font-bold">{totalQuestions - score}</span>
              <span className="text-sm text-muted-foreground">Incorrect</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <Trophy className="w-8 h-8 text-accent" />
              <span className="text-2xl font-bold">{totalQuestions}</span>
              <span className="text-sm text-muted-foreground">Total Questions</span>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="quiz-gradient text-lg px-8 py-6 hover:scale-105 transition-transform"
            onClick={onRestart}
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ResultsScreen;

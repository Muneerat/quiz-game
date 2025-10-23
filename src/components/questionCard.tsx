import { useState } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import type { Question } from "@/data/quizdata";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

const QuestionCard = ({ question, questionNumber, totalQuestions, onAnswer }: QuestionCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    const isCorrect = index === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }, 1500);
  };

  const getOptionClassName = (index: number) => {
    if (!showFeedback) {
      return "hover:border-blue-400 hover:bg-blue-600/5 cursor-pointer transition-all hover:scale-[1.02]";
    }
    
    if (index === question.correctAnswer) {
      return "border-green-400 bg-green-400 animate-bounce-in";
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return "border-red-400 bg-red-400 animate-bounce-in";
    }
    
    return "opacity-50";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="glass-effect border-2 border-primary/20 p-6 md:p-8 max-w-3xl w-full animate-slide-up">
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            
            <span className="text-sm font-medium text-muted-foreground">
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
            {question.question}
          </h2>
          
          <div className="space-y-3 pt-4">
            {question.options.map((option: any, index: any) => (
              <Card
                key={index}
                className={`p-4 border-2 transition-all ${getOptionClassName(index)}`}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">{option}</span>
                  {showFeedback && index === question.correctAnswer && (
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  )}
                  {showFeedback && index === selectedAnswer && index !== question.correctAnswer && (
                    <XCircle className="w-6 h-6 text-error" />
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          {showFeedback && selectedAnswer === question.correctAnswer && (
            <div className="text-center p-4 bg-success-light rounded-lg animate-scale-in">
              <p className="text-lg font-semibold text-success">Correct! Well done! </p>
            </div>
          )}
          
          {showFeedback && selectedAnswer !== question.correctAnswer && (
            <div className="text-center p-4 bg-error-light rounded-lg animate-scale-in">
              <p className="text-lg font-semibold text-error">Not quite right</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default QuestionCard;

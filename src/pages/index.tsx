import QuestionCard from "@/components/questionCard";
import ResultsScreen from "@/components/resultScreen";
import WelcomePage from "@/components/welcomePage";
import { quizQuestions } from "@/data/quizdata";
import { useState } from "react";


export default function Index() {
     const [gameState, setGameState] = useState<"start" | "playing" | "results">("start");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
   const handleStart = () => {
    setGameState("playing");
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameState("results");
    }
  };
   const handleRestart = () => {
    setGameState("start");
    setCurrentQuestionIndex(0);
    setScore(0);
  };
  
  return (
    <div>
  {
    gameState === "start" ? <WelcomePage onStart={handleStart} totalQuestions={quizQuestions.length} />
    : gameState === "playing" ? <QuestionCard
        question={quizQuestions[currentQuestionIndex]}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={quizQuestions.length}
        onAnswer={handleAnswer}
      /> : <ResultsScreen  score={score} 
        totalQuestions={quizQuestions.length}
        onRestart={handleRestart} />
  }
        
    </div>
  )
}

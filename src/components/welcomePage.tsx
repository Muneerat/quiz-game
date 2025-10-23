// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Trophy, Brain, Zap } from "lucide-react";

import { Button } from "./ui/button";

interface StartScreenProps {
  onStart: () => void;
  totalQuestions: number;
}

const WelcomePage = ({ onStart, }: StartScreenProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="border-2 border-primary/20 p-8 md:p-12 max-w-2xl w-full animate-scale-in">
        <div className="text-center space-y-6 ">  
          <h1 className="text-4xl md:text-6xl font-bold ">
            Quiz Master
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto">
            Test your knowledge across multiple categories. Are you ready to become a champion?
          </p>
          
          <Button
            size="lg" 
            className="border-white text-lg px-8 py-6 hover:scale-105 transition-transform"
            onClick={onStart}
          >
            Start Quiz
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
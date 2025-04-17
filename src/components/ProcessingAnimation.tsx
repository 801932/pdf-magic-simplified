
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";

interface ProcessingAnimationProps {
  text?: string;
  isComplete?: boolean;
}

const ProcessingAnimation = ({ text = "Processing your file...", isComplete = false }: ProcessingAnimationProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isComplete) {
      setProgress(100);
      return;
    }

    const timer = setTimeout(() => {
      setProgress((prevProgress) => {
        // Slow down as it gets closer to 90%
        if (prevProgress >= 90) {
          return prevProgress;
        }
        
        const step = Math.random() * 10;
        return Math.min(prevProgress + step, 90);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [progress, isComplete]);

  return (
    <div className="w-full py-8">
      <div className="flex flex-col items-center space-y-4">
        {!isComplete ? (
          <>
            <div className="relative h-16 w-16">
              <svg 
                className="animate-spin h-16 w-16 text-primary" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <circle 
                  className="opacity-25" 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="currentColor" 
                  strokeWidth="4"
                ></circle>
                <path 
                  className="opacity-75" 
                  fill="currentColor" 
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
            <h3 className="text-lg font-medium">{text}</h3>
            <div className="w-full max-w-md">
              <Progress value={progress} className="h-2" />
            </div>
            <p className="text-sm text-gray-500">This may take a few moments</p>
          </>
        ) : (
          <>
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg 
                className="h-8 w-8 text-green-600" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M5 13l4 4L19 7" 
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-green-600">Processing complete!</h3>
            <div className="w-full max-w-md">
              <Progress value={100} className="h-2" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProcessingAnimation;

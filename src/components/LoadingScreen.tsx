import { useEffect, useState } from "react";
import silkartLogo from "@/assets/silkart-new-logo.png";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onLoadingComplete, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary/20 via-background to-primary/10 flex items-center justify-center z-50 animate-fade-in">
      <div className="text-center space-y-6">
        <div className="relative">
          <img 
            src={silkartLogo} 
            alt="SilkArt Loading" 
            className="w-48 h-24 object-contain mx-auto animate-pulse"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 animate-[slide-in-right_2s_ease-in-out_infinite]"></div>
        </div>
        
        <div className="space-y-2">
          <h1 className="font-heading text-3xl font-bold text-primary animate-scale-in">
            Welcome to SilkArt
          </h1>
          <p className="text-muted-foreground animate-fade-in">
            Authentic Dharmavaram Sarees Loading...
          </p>
        </div>

        <div className="flex justify-center space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};
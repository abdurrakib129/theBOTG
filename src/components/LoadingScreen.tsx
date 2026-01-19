import { useEffect, useState } from 'react';
import logo from '@/assets/logo.png';

interface LoadingScreenProps {
  onLoadComplete: () => void;
}

const LoadingScreen = ({ onLoadComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Animated rings */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 rounded-full border-2 border-primary/20 animate-pulse-ring" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-32 w-32 rounded-full border-2 border-secondary/30 animate-pulse-ring animation-delay-300" />
        </div>
        
        {/* Logo */}
        <div className="relative h-28 w-28 animate-float">
          <img
            src={logo}
            alt="Brother On The Globe"
            className="h-full w-full object-contain drop-shadow-lg"
          />
        </div>
      </div>

      {/* Brand name */}
      <h1 className="mt-8 font-display text-2xl font-bold text-gradient-sky animate-fade-in-up">
        Brother On The Globe
      </h1>

      {/* Progress bar */}
      <div className="mt-6 w-48">
        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-gradient-sky transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Loading adventure...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;

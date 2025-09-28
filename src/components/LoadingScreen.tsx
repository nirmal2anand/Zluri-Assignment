import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Terminal, Cpu, Database, Zap } from "lucide-react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    "Initializing neural networks...",
    "Loading application matrix...",
    "Preparing cyber interface...",
    "Setting up neural recommendations...",
    "Neural hub ready!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 2;
        
        // Update step based on progress
        const stepIndex = Math.floor((newProgress / 100) * loadingSteps.length);
        setCurrentStep(Math.min(stepIndex, loadingSteps.length - 1));
        
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onLoadingComplete();
          }, 500);
          return 100;
        }
        
        return newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 bg-space-black flex items-center justify-center z-50" 
         style={{
           backgroundImage: `
             radial-gradient(circle at 20% 50%, hsl(var(--neon-blue) / 0.1) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, hsl(var(--plasma-purple) / 0.1) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, hsl(var(--neon-green) / 0.05) 0%, transparent 50%)
           `
         }}>
      <div className="text-center max-w-md mx-auto px-6">
        {/* Neural Logo */}
        <div className="mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-plasma-purple rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow animate-float">
            <Terminal className="h-8 w-8 text-cosmic-white" />
          </div>
          <div className="w-24 h-24 bg-gradient-to-br from-neon-blue/20 to-plasma-purple/20 rounded-2xl flex items-center justify-center text-5xl mx-auto mb-6 animate-pulse border border-neon">
            🧠
          </div>
        </div>

        {/* Neural Title */}
        <h1 className="text-4xl font-heading font-bold mb-3 text-gradient-primary font-mono animate-neon-pulse">
          Zluri Hub
        </h1>
        <p className="text-starlight mb-8 font-mono">
          <span className="text-cyber-cyan">&gt;</span> Advanced neural interface for cyber operations
        </p>

        {/* Neural Progress */}
        <div className="space-y-4">
          <Progress value={progress} className="w-full h-3 bg-void-dark border border-neon" />
          <p className="text-sm text-cyber-cyan animate-neon-pulse font-mono">
            {loadingSteps[currentStep]}
          </p>
          <p className="text-xs text-starlight font-mono">
            {progress}% neural initialization complete
          </p>
        </div>

        {/* Neural Loading Animation */}
        <div className="flex justify-center gap-3 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-gradient-to-r from-neon-blue to-plasma-purple rounded-full animate-bounce neon-glow"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>

        {/* Neural Status Indicators */}
        <div className="flex justify-center gap-4 mt-8">
          <div className="flex items-center gap-2 text-xs text-starlight font-mono">
            <Cpu className="h-3 w-3 text-neon-green" />
            CPU_ONLINE
          </div>
          <div className="flex items-center gap-2 text-xs text-starlight font-mono">
            <Database className="h-3 w-3 text-cyber-cyan" />
            DB_CONNECTED
          </div>
          <div className="flex items-center gap-2 text-xs text-starlight font-mono">
            <Zap className="h-3 w-3 text-electric-orange" />
            NEURAL_ACTIVE
          </div>
        </div>
      </div>
    </div>
  );
};
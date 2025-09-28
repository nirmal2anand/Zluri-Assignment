import { Home, User, Grid3X3, Settings, Zap, Terminal, Cpu, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const navItems = [
    { icon: Home, label: "MATRIX", path: "/", emoji: "🌐" },
    { icon: User, label: "NEURAL", path: "/dashboard", emoji: "🧠" },
    ...(user?.role === 'admin' ? [{ icon: Settings, label: "SYSTEM", path: "/admin", emoji: "⚡" }] : [])
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden glass-dark backdrop-blur-2xl border-t-2 border-neon shadow-neon">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-around">
          {navItems.map(({ icon: Icon, label, path, emoji }) => {
            const isActive = location.pathname === path;
            return (
              <Button
                key={path}
                variant="ghost"
                size="sm"
                onClick={() => navigate(path)}
                className={`flex-col h-auto py-4 px-4 rounded-lg transition-all duration-200 relative ${
                  isActive 
                    ? 'bg-gradient-to-r from-neon-blue to-plasma-purple text-cosmic-white shadow-neon scale-105 neon-glow' 
                    : 'hover:bg-neon-blue/10 hover:scale-105 hover:border-neon'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{emoji}</span>
                  <Icon className={`h-4 w-4 ${isActive ? 'text-cosmic-white' : 'text-starlight'}`} />
                </div>
                <span className={`text-xs font-bold mt-1 font-mono ${isActive ? 'text-cosmic-white' : 'text-starlight'}`}>
                  {label}
                </span>
                {isActive && (
                  <div className="absolute -top-2 w-10 h-1 bg-gradient-to-r from-neon-green to-cyber-cyan rounded-full animate-neon-pulse"></div>
                )}
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
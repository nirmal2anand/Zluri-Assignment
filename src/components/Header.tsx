import { Search, Bell, Grid3X3, List, Zap, Terminal, Cpu, Network, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WalkthroughTrigger } from "@/components/WalkthroughTrigger";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export const Header = ({ searchTerm, onSearchChange, viewMode, onViewModeChange }: HeaderProps) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    toast({
      title: "Neural Session Terminated",
      description: "You have been logged out of Zluri Hub.",
    });
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neon glass-dark backdrop-blur-2xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Cyberpunk Logo and Title */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-plasma-purple rounded-xl flex items-center justify-center neon-glow animate-float">
                <Terminal className="h-6 w-6 text-cosmic-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-neon-green rounded-full animate-neon-pulse neon-glow-green"></div>
            </div>
            <div>
              <h1 className="text-3xl font-heading font-bold text-gradient-primary animate-neon-pulse">
                Zluri Hub
              </h1>
              <p className="text-sm text-starlight font-mono">
                <span className="text-cyber-cyan">&gt;</span> Welcome, {user?.name} | {user?.department} Node
              </p>
            </div>
          </div>

          {/* Cyberpunk Search and Actions */}
          <div className="flex items-center gap-4">
            {/* Neural Search Interface */}
            <div className="relative" data-walkthrough="search-bar">
              <Search className="absolute left-4 top-1/2 h-5 w-5 text-cyber-cyan -translate-y-1/2" />
              <Input
                placeholder="neural_search.exe --query..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-12 pr-4 w-80 h-12 border-neon bg-void-dark text-cosmic-white placeholder:text-starlight focus:border-neon-blue focus:neon-glow transition-all duration-200 rounded-lg font-mono"
              />
              {searchTerm && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-hot-pink/20 text-hot-pink"
                  onClick={() => onSearchChange('')}
                >
                  ×
                </Button>
              )}
            </div>

            {/* Neural View Toggle */}
            <div className="flex items-center border-neon rounded-lg overflow-hidden bg-void-dark">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('grid')}
                className={`rounded-none border-0 font-mono text-xs ${
                  viewMode === 'grid' 
                    ? 'bg-neon-blue text-space-black hover:bg-neon-blue/90 neon-glow' 
                    : 'text-starlight hover:text-cosmic-white hover:bg-cosmic-gray/50'
                }`}
              >
                <Grid3X3 className="h-4 w-4 mr-1" />
                GRID
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('list')}
                className={`rounded-none border-0 font-mono text-xs ${
                  viewMode === 'list' 
                    ? 'bg-neon-blue text-space-black hover:bg-neon-blue/90 neon-glow' 
                    : 'text-starlight hover:text-cosmic-white hover:bg-cosmic-gray/50'
                }`}
              >
                <List className="h-4 w-4 mr-1" />
                LIST
              </Button>
            </div>

            {/* System Status Indicators */}
            <WalkthroughTrigger />
            
            <Button variant="ghost" size="icon" className="relative h-12 w-12 rounded-lg hover:bg-plasma-purple/20 transition-all duration-200 border-neon-purple">
              <Bell className="h-5 w-5 text-plasma-purple" />
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-hot-pink to-electric-orange text-cosmic-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-neon-pulse neon-glow">
                3
              </span>
            </Button>

            {/* User Profile & Logout */}
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-12 px-4 border border-neon-green text-neon-green hover:bg-neon-green/10 rounded-lg font-mono font-semibold"
                onClick={() => navigate('/profile')}
              >
                <User className="h-4 w-4 mr-2" />
                {user?.role.toUpperCase()}
              </Button>
              
              <Button 
                variant="default" 
                size="sm" 
                className="h-12 px-4 bg-gradient-to-r from-hot-pink to-electric-orange text-cosmic-white hover:from-hot-pink/90 hover:to-electric-orange/90 rounded-lg font-mono font-bold shadow-neon hover:shadow-neon transition-all duration-200"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                LOGOUT
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
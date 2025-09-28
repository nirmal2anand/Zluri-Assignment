import { Star, Users, CheckCircle, Lock, Zap, Cpu, Shield, Terminal, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { App } from "@/lib/mockData";

interface AppCardProps {
  app: App;
  onRequestAccess: (app: App) => void;
  onViewDetails: (app: App) => void;
  viewMode: 'grid' | 'list';
}

export const AppCard = ({ app, onRequestAccess, onViewDetails, viewMode }: AppCardProps) => {
  const isAvailable = app.accessStatus === 'available';
  
  if (viewMode === 'list') {
    return (
      <Card className="group transition-all duration-300 hover:shadow-neon hover:-translate-y-1 border-neon bg-gradient-to-r from-void-dark to-cosmic-gray/50 hover:from-void-dark hover:to-cosmic-gray overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            {/* Neural App Interface */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-br from-neon-blue/20 to-plasma-purple/20 rounded-2xl flex items-center justify-center text-4xl shadow-lg group-hover:shadow-neon transition-all duration-300 group-hover:scale-105 border-neon">
                {app.logo}
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-neon-green to-cyber-cyan rounded-full flex items-center justify-center text-xs font-bold text-space-black shadow-lg neon-glow-green">
                {app.rating}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-neon-blue rounded-full flex items-center justify-center">
                <Cpu className="h-3 w-3 text-space-black" />
              </div>
            </div>
            
            {/* App Data Stream */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-heading font-bold text-cosmic-white mb-2 font-mono">{app.name}</h3>
                  <p className="text-base text-starlight mb-4 line-clamp-2 leading-relaxed">{app.description}</p>
                  
                  <div className="flex items-center gap-6 mb-4">
                    {/* Neural Rating */}
                    <div className="flex items-center gap-2 bg-neon-green/10 px-3 py-1 rounded-full border-neon-green">
                      <Star className="h-4 w-4 fill-neon-green text-neon-green" />
                      <span className="text-sm font-bold text-neon-green font-mono">{app.rating}</span>
                      <span className="text-xs text-starlight">rating</span>
                    </div>
                    
                    {/* User Count */}
                    <div className="flex items-center gap-2 bg-cyber-cyan/10 px-3 py-1 rounded-full border-neon">
                      <Users className="h-4 w-4 text-cyber-cyan" />
                      <span className="text-sm font-semibold text-cyber-cyan font-mono">{app.usageCount.toLocaleString()}</span>
                      <span className="text-xs text-starlight">users</span>
                    </div>
                    
                    {/* Department Tag */}
                    <Badge variant="outline" className="text-xs bg-gradient-to-r from-plasma-purple/20 to-hot-pink/20 border-neon-purple text-plasma-purple font-semibold font-mono">
                      {app.department[0]}
                      {app.department.length > 1 && ` +${app.department.length - 1}`}
                    </Badge>
                  </div>
                </div>
                
                {/* Neural Controls */}
                <div className="flex flex-col items-end gap-3 ml-6">
                  {/* Status Indicator */}
                  <div className="flex items-center gap-2">
                    {isAvailable ? (
                      <div className="flex items-center gap-2 bg-neon-green/10 px-3 py-1 rounded-full border-neon-green">
                        <Shield className="h-4 w-4 text-neon-green" />
                        <span className="text-sm font-bold text-neon-green font-mono">ONLINE</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 bg-starlight/10 px-3 py-1 rounded-full border border-starlight/30">
                        <Lock className="h-4 w-4 text-starlight" />
                        <span className="text-sm font-medium text-starlight font-mono">LOCKED</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewDetails(app)}
                      className="border-neon bg-void-dark text-cyber-cyan hover:bg-cyber-cyan/10 hover:text-cyber-cyan rounded-lg font-mono font-semibold"
                    >
                      <Terminal className="h-4 w-4 mr-1" />
                      ANALYZE
                    </Button>
                    
                    {!isAvailable && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => onRequestAccess(app)}
                        className="bg-gradient-to-r from-neon-blue to-plasma-purple text-cosmic-white hover:from-neon-blue/90 hover:to-plasma-purple/90 rounded-lg font-mono font-bold shadow-neon hover:shadow-neon"
                      >
                        <Zap className="h-4 w-4 mr-1" />
                        HACK_IN
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group transition-all duration-300 hover:shadow-neon hover:-translate-y-2 border-neon bg-gradient-to-br from-void-dark via-cosmic-gray/30 to-void-dark overflow-hidden relative">
      <CardHeader className="pb-4 relative">
        {/* Neural Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-plasma-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* App Neural Interface */}
        <div className="relative w-24 h-24 bg-gradient-to-br from-neon-blue/20 to-plasma-purple/20 rounded-2xl flex items-center justify-center text-5xl mb-4 mx-auto shadow-lg group-hover:shadow-neon transition-all duration-300 group-hover:scale-110 border-neon">
          {app.logo}
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-r from-neon-green to-cyber-cyan rounded-full flex items-center justify-center text-xs font-bold text-space-black shadow-lg neon-glow-green">
            {app.rating}
          </div>
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-hot-pink rounded-full flex items-center justify-center">
            <Activity className="h-4 w-4 text-cosmic-white" />
          </div>
        </div>
        
        {/* Neural Status Badge */}
        <div className="flex justify-center mb-3">
          {isAvailable ? (
            <Badge className="bg-gradient-to-r from-neon-green to-cyber-cyan text-space-black border-0 shadow-lg neon-glow-green px-4 py-1 font-mono font-bold">
              <Shield className="h-3 w-3 mr-1" />
              ONLINE
            </Badge>
          ) : (
            <Badge variant="outline" className="border-neon-purple text-plasma-purple bg-plasma-purple/5 px-4 py-1 font-mono">
              <Lock className="h-3 w-3 mr-1" />
              LOCKED
            </Badge>
          )}
        </div>
        
        <CardTitle className="text-center text-xl font-heading font-bold mb-2 text-cosmic-white font-mono">{app.name}</CardTitle>
        <CardDescription className="text-center text-sm line-clamp-2 min-h-[2.5rem] text-starlight leading-relaxed">
          {app.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-4">
        {/* Neural Stats Grid */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-center gap-2 bg-neon-green/10 px-3 py-2 rounded-lg border-neon-green">
            <Star className="h-4 w-4 fill-neon-green text-neon-green" />
            <div className="text-center">
              <div className="font-bold text-neon-green font-mono">{app.rating}</div>
              <div className="text-xs text-starlight">rating</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 bg-cyber-cyan/10 px-3 py-2 rounded-lg border-neon">
            <Users className="h-4 w-4 text-cyber-cyan" />
            <div className="text-center">
              <div className="font-bold text-cyber-cyan font-mono">{app.usageCount.toLocaleString()}</div>
              <div className="text-xs text-starlight">users</div>
            </div>
          </div>
        </div>
        
        {/* Department Neural Tag */}
        <div className="flex justify-center">
          <Badge variant="secondary" className="text-xs bg-gradient-to-r from-plasma-purple/20 to-hot-pink/20 border-neon-purple text-plasma-purple font-semibold px-3 py-1 font-mono">
            {app.department[0]}
            {app.department.length > 1 && ` +${app.department.length - 1}`}
          </Badge>
        </div>
        
        {/* Neural Action Controls */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-neon bg-void-dark text-cyber-cyan hover:bg-cyber-cyan/10 hover:text-cyber-cyan rounded-lg font-mono font-semibold"
            onClick={() => onViewDetails(app)}
          >
            <Terminal className="h-4 w-4 mr-1" />
            ANALYZE
          </Button>
          {!isAvailable && (
            <Button
              variant="default"
              size="sm"
              className="flex-1 bg-gradient-to-r from-neon-blue to-plasma-purple text-cosmic-white hover:from-neon-blue/90 hover:to-plasma-purple/90 rounded-lg font-mono font-bold shadow-neon hover:shadow-neon"
              onClick={() => onRequestAccess(app)}
            >
              <Zap className="h-4 w-4 mr-1" />
              HACK
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Terminal, Eye, EyeOff, Shield, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        toast({
          title: "Neural Access Granted",
          description: "Welcome to Zluri Hub. Neural interface activated.",
        });
        navigate('/');
      } else {
        toast({
          title: "Access Denied",
          description: "Invalid neural credentials. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "System Error",
        description: "Neural network connection failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    try {
      // Simulate Google OAuth login
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create a demo user for Google login
      const googleUser = {
        id: 'google_' + Date.now(),
        email: 'user@gmail.com',
        name: 'Google User',
        department: 'Engineering',
        role: 'user' as const
      };
      
      // Simulate successful login
      localStorage.setItem('zluri_user', JSON.stringify(googleUser));
      window.location.reload(); // Trigger auth context update
      
      toast({
        title: "Google Access Granted",
        description: "Welcome to Zluri Hub via Google OAuth.",
      });
      navigate('/');
    } catch (error) {
      toast({
        title: "Google Auth Failed",
        description: "Failed to authenticate with Google. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-space-black flex items-center justify-center relative overflow-hidden"
         style={{
           backgroundImage: `
             radial-gradient(circle at 20% 50%, hsl(var(--neon-blue) / 0.1) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, hsl(var(--plasma-purple) / 0.1) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, hsl(var(--neon-green) / 0.05) 0%, transparent 50%)
           `
         }}>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-neon-blue/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-plasma-purple/10 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-40 w-28 h-28 bg-neon-green/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-20 w-36 h-36 bg-hot-pink/10 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="w-full max-w-md mx-auto px-6 relative z-10">
        {/* Neural Access Terminal */}
        <Card className="glass-dark border-neon shadow-neon">
          <CardHeader className="text-center pb-6">
            {/* Neural Logo */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-neon-blue to-plasma-purple rounded-2xl flex items-center justify-center neon-glow animate-float">
                <Terminal className="h-10 w-10 text-cosmic-white" />
              </div>
            </div>
            
            <CardTitle className="text-3xl font-heading font-bold text-gradient-primary font-mono animate-neon-pulse">
              Zluri
            </CardTitle>
            <p className="text-starlight font-mono text-sm mt-2">
              <span className="text-cyber-cyan">&gt;</span> Enter your neural credentials
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-cyber-cyan font-mono text-sm font-semibold">
                  NEURAL_ID
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@zluri.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-void-dark border-neon text-cosmic-white placeholder:text-starlight focus:border-neon-blue focus:neon-glow transition-all duration-200 rounded-lg font-mono"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-cyber-cyan font-mono text-sm font-semibold">
                  NEURAL_KEY
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-void-dark border-neon text-cosmic-white placeholder:text-starlight focus:border-neon-blue focus:neon-glow transition-all duration-200 rounded-lg font-mono pr-12"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-neon-blue/20 text-cyber-cyan"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-neon-blue to-plasma-purple text-cosmic-white hover:from-neon-blue/90 hover:to-plasma-purple/90 rounded-lg font-mono font-bold shadow-neon hover:shadow-neon transition-all duration-200 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-cosmic-white border-t-transparent rounded-full animate-spin"></div>
                    <span>INITIALIZING...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <span>ACCESS_NEURAL_HUB</span>
                  </div>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neon"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-void-dark text-starlight font-mono">OR</span>
              </div>
            </div>

            {/* Google Login Button */}
            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full h-12 bg-gradient-to-r from-electric-orange to-hot-pink text-cosmic-white hover:from-electric-orange/90 hover:to-hot-pink/90 rounded-lg font-mono font-bold shadow-neon hover:shadow-neon transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-cosmic-white border-t-transparent rounded-full animate-spin"></div>
                  <span>CONNECTING...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>GOOGLE_ACCESS</span>
                </div>
              )}
            </Button>

            {/* Demo Credentials */}
            <div className="mt-8 p-4 bg-gradient-to-r from-neon-blue/10 to-plasma-purple/10 rounded-lg border border-neon/30">
              <h3 className="text-neon-green font-mono text-sm font-bold mb-3">
                ACCESS_METHODS:
              </h3>
              <div className="space-y-2 text-xs font-mono text-starlight">
                <div className="flex items-center gap-2">
                  <span className="text-cyber-cyan">Google:</span>
                  <span>Click "GOOGLE_ACCESS" button</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyber-cyan">Admin:</span>
                  <span>admin@zluri.com / admin123</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyber-cyan">User:</span>
                  <span>user@zluri.com / user123</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyber-cyan">Sarah:</span>
                  <span>sarah@zluri.com / sarah123</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Neural Status */}
        <div className="flex justify-center gap-6 mt-6">
          <div className="flex items-center gap-2 text-xs text-starlight font-mono">
            <Zap className="h-3 w-3 text-neon-green" />
            NEURAL_ONLINE
          </div>
          <div className="flex items-center gap-2 text-xs text-starlight font-mono">
            <Shield className="h-3 w-3 text-cyber-cyan" />
            SECURE_CONNECTION
          </div>
        </div>
      </div>
    </div>
  );
}

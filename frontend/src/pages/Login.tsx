import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/components/ThemeProvider";

export default function Login() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim() || !password.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate login delay
    setTimeout(() => {
      // For demo purposes, accept any credentials
      localStorage.setItem("auth", JSON.stringify({
        isAuthenticated: true,
        user: {
          id: "user-123",
          username: username,
          email: `${username}@example.com`,
          firstName: username.charAt(0).toUpperCase() + username.slice(1),
          lastName: "User"
        }
      }));
      
      toast({
        title: "Welcome!",
        description: "Login successful. Redirecting to dashboard...",
      });
      
      setIsLoading(false);
      setLocation("/dashboard");
      window.location.reload(); // Refresh to update auth state
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>

      {/* Theme Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="absolute top-4 right-4 z-10 bg-white/10 dark:bg-black/10 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-black/20"
        data-testid="button-theme-toggle"
      >
        <span className="material-icons text-white dark:text-gray-200">
          {theme === "light" ? "dark_mode" : "light_mode"}
        </span>
      </Button>

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Logo and Title */}
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 material-elevation-4">
            <span className="material-icons text-4xl text-white dark:text-gray-200">analytics</span>
          </div>
          <h1 className="text-4xl font-bold text-white dark:text-gray-100 mb-2">Call Analytics</h1>
          <p className="text-white/80 dark:text-gray-300 text-lg">
            Advanced speaker timing and data visualization
          </p>
        </div>

        {/* Login Card */}
        <Card className="material-elevation-4 backdrop-blur-sm bg-white/95 dark:bg-gray-800/95 border-0">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-semibold text-center text-foreground">
              Welcome Back
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Sign in to access your analytics dashboard
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm font-medium">
                    Username
                  </Label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                      person
                    </span>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10 h-12 text-base transition-all duration-200 focus:ring-2 focus:ring-primary"
                      disabled={isLoading}
                      data-testid="input-username"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                      lock
                    </span>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 h-12 text-base transition-all duration-200 focus:ring-2 focus:ring-primary"
                      disabled={isLoading}
                      data-testid="input-password"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 text-sm">
                  <input 
                    type="checkbox" 
                    className="rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
                  />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <Button variant="link" className="p-0 h-auto text-primary font-medium">
                  Forgot password?
                </Button>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium ripple-effect relative overflow-hidden"
                data-testid="button-login"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <span className="material-icons mr-2">login</span>
                    Sign In
                  </>
                )}
              </Button>

              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-10 ripple-effect">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </Button>
                  <Button variant="outline" className="h-10 ripple-effect">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.160 1.219-5.160s-.312-.623-.312-1.543c0-1.445.839-2.524 1.883-2.524.888 0 1.317.664 1.317 1.460 0 .889-.567 2.219-.858 3.449-.244 1.029.516 1.868 1.529 1.868 1.836 0 3.247-1.934 3.247-4.728 0-2.473-1.778-4.201-4.317-4.201-2.940 0-4.671 2.205-4.671 4.487 0 .887.341 1.837.767 2.354.084.102.096.191.071.295-.078.324-.252 1.026-.287 1.169-.045.186-.147.226-.339.137-1.266-.588-2.057-2.434-2.057-3.914 0-3.257 2.366-6.249 6.824-6.249 3.583 0 6.369 2.553 6.369 5.962 0 3.558-2.244 6.423-5.362 6.423-1.047 0-2.033-.547-2.370-1.201l-.644 2.457c-.233.897-.864 2.023-1.287 2.709.969.299 1.996.458 3.063.458 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                    Demo
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { icon: "analytics", text: "Speaker Analysis" },
            { icon: "timeline", text: "Call Timing" },
            { icon: "dashboard", text: "Real-time Data" }
          ].map((feature, index) => (
            <div key={index} className="bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-lg p-4 text-white dark:text-gray-200">
              <span className="material-icons text-2xl mb-2 block">{feature.icon}</span>
              <p className="text-sm font-medium">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
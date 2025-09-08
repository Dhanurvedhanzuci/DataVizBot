import { useTheme } from "@/components/ThemeProvider";
import { useStaticAuth } from "@/hooks/useStaticAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface TopAppBarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function TopAppBar({ sidebarOpen, setSidebarOpen }: TopAppBarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useStaticAuth();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    logout();
    setLocation("/login");
  };

  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return "??";
    const first = firstName?.charAt(0).toUpperCase() || "";
    const last = lastName?.charAt(0).toUpperCase() || "";
    return first + last;
  };

  const getDisplayName = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return "User";
    return [firstName, lastName].filter(Boolean).join(" ");
  };

  return (
    <header className="bg-card border-b border-border px-4 sm:px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden"
            data-testid="button-menu-toggle"
          >
            <span className="material-icons">menu</span>
          </Button>
          <h1 className="text-lg sm:text-xl font-bold text-foreground truncate">
            Analytics Dashboard
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-muted"
            data-testid="button-theme-toggle"
          >
            <span className="material-icons text-muted-foreground">
              {theme === "light" ? "light_mode" : "dark_mode"}
            </span>
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-secondary-foreground text-sm font-medium" data-testid="text-user-initials">
                {getInitials(user?.firstName, user?.lastName)}
              </span>
            </div>
            <span className="font-medium text-foreground hidden sm:block" data-testid="text-user-name">
              {getDisplayName(user?.firstName, user?.lastName)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-logout"
            >
              <span className="material-icons text-sm">logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

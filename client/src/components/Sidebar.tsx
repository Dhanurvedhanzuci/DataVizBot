import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Dashboard", icon: "dashboard", href: "#", current: true },
  { name: "Upload Data", icon: "cloud_upload", href: "#", current: false },
  { name: "Visualizations", icon: "bar_chart", href: "#", current: false },
  { name: "Share Reports", icon: "share", href: "#", current: false },
  { name: "Settings", icon: "settings", href: "#", current: false },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setIsOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-screen bg-card border-r border-border sidebar-transition z-50 flex flex-col",
        // Desktop behavior
        !isMobile && (isOpen ? "w-64" : "w-16"),
        // Mobile behavior - slide in/out
        isMobile && (isOpen ? "w-64 translate-x-0" : "w-64 -translate-x-full")
      )}>
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="material-icons text-primary-foreground">analytics</span>
              </div>
              {(isOpen || isMobile) && (
                <div className="min-w-0">
                  <h2 className="font-bold text-foreground truncate">Call Analytics</h2>
                  <p className="text-xs text-muted-foreground truncate">Data Platform</p>
                </div>
              )}
            </div>
            
            {!isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="flex-shrink-0"
                data-testid="button-toggle-sidebar"
              >
                <span className="material-icons text-sm">
                  {isOpen ? "chevron_left" : "chevron_right"}
                </span>
              </Button>
            )}
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 p-3 rounded-lg transition-all group relative",
                item.current
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
            >
              <span className="material-icons text-sm flex-shrink-0">{item.icon}</span>
              {(isOpen || isMobile) && (
                <span className="font-medium truncate">{item.name}</span>
              )}
              
              {/* Tooltip for collapsed desktop sidebar */}
              {!isOpen && !isMobile && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {item.name}
                </div>
              )}
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className={cn(
            "flex items-center space-x-3 p-3 rounded-lg bg-muted/50",
            (!isOpen && !isMobile) && "justify-center"
          )}>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
              <span className="material-icons text-accent-foreground text-sm">person</span>
            </div>
            {(isOpen || isMobile) && (
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">Demo User</p>
                <p className="text-xs text-muted-foreground truncate">demo@example.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

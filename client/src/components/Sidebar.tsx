import { cn } from "@/lib/utils";
import { useState } from "react";

const navigation = [
  { name: "Dashboard", icon: "dashboard", href: "#", current: true },
  { name: "Upload Data", icon: "cloud_upload", href: "#", current: false },
  { name: "Visualizations", icon: "bar_chart", href: "#", current: false },
  { name: "Share Reports", icon: "share", href: "#", current: false },
  { name: "Settings", icon: "settings", href: "#", current: false },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-card border-r border-border sidebar-transition z-50",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="material-icons text-primary-foreground">analytics</span>
          </div>
          {isOpen && (
            <div>
              <h2 className="font-bold text-foreground">CreativeData</h2>
              <p className="text-xs text-muted-foreground">Analytics Platform</p>
            </div>
          )}
        </div>
        
        <nav className="space-y-2">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 p-3 rounded-lg transition-all",
                item.current
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
            >
              <span className="material-icons text-sm">{item.icon}</span>
              {isOpen && <span className="font-medium">{item.name}</span>}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

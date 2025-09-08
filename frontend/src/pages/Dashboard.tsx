import { useState } from "react";
import { useStaticAuth } from "@/hooks/useStaticAuth";
import Sidebar from "@/components/Sidebar";
import TopAppBar from "@/components/TopAppBar";
import StatsCards from "@/components/StatsCards";
import ChartsSection from "@/components/ChartsSection";
import DataTable from "@/components/DataTable";
import ChatBot from "@/components/ChatBot";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { isAuthenticated } = useStaticAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return null; // Protected by router
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <main className={cn(
        "min-h-screen transition-all duration-300",
        // Desktop responsive margin
        "md:ml-64 lg:ml-64",
        // Adjust margin based on sidebar state on desktop
        !sidebarOpen && "md:ml-16 lg:ml-16",
        // Mobile - no margin when sidebar is closed
        "ml-0"
      )}>
        <TopAppBar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
        />
        
        <div className="p-4 sm:p-6 space-y-6 fade-in">
          <StatsCards />
          <ChartsSection />
          <DataTable />
        </div>
      </main>
      
      <ChatBot />
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardStats {
  totalUploads: number;
  totalVisualizations: number;
  totalShares: number;
  dataProcessed: string;
}

const statsConfig = [
  {
    title: "Total Uploads",
    key: "totalUploads" as keyof DashboardStats,
    icon: "cloud_upload",
    color: "primary",
    change: "+12%",
  },
  {
    title: "Data Processed",
    key: "dataProcessed" as keyof DashboardStats,
    icon: "storage",
    color: "secondary",
    change: "+8%",
  },
  {
    title: "Visualizations",
    key: "totalVisualizations" as keyof DashboardStats,
    icon: "bar_chart",
    color: "accent",
    change: "+24%",
  },
  {
    title: "Shares",
    key: "totalShares" as keyof DashboardStats,
    icon: "share",
    color: "orange",
    change: "+18%",
  },
];

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <div className="h-3 sm:h-4 bg-muted rounded w-16 sm:w-20"></div>
                  <div className="h-6 sm:h-8 bg-muted rounded w-12 sm:w-16"></div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-muted rounded-full flex-shrink-0"></div>
              </div>
              <div className="mt-3 sm:mt-4 flex items-center space-x-2">
                <div className="h-3 sm:h-4 bg-muted rounded w-8 sm:w-12"></div>
                <div className="h-3 sm:h-4 bg-muted rounded w-16 sm:w-24"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statsConfig.map((stat) => (
        <Card key={stat.key} className="material-elevation-1 ripple-effect cursor-pointer hover:shadow-md transition-all overflow-hidden">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-muted-foreground text-xs sm:text-sm font-medium truncate">
                  {stat.title}
                </p>
                <p className="text-xl sm:text-2xl font-bold text-foreground mt-1" data-testid={`stat-${stat.key}`}>
                  {stats?.[stat.key] ?? 0}
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-${stat.color}/10 rounded-full flex items-center justify-center flex-shrink-0 ml-3`}>
                <span className={`material-icons text-${stat.color} text-lg sm:text-xl`}>{stat.icon}</span>
              </div>
            </div>
            <div className="mt-3 sm:mt-4 flex items-center">
              <span className="text-accent text-xs sm:text-sm font-medium">{stat.change}</span>
              <span className="text-muted-foreground text-xs sm:text-sm ml-2 truncate">from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

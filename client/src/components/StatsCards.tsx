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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-20"></div>
                  <div className="h-8 bg-muted rounded w-16"></div>
                </div>
                <div className="w-12 h-12 bg-muted rounded-full"></div>
              </div>
              <div className="mt-4 flex items-center space-x-2">
                <div className="h-4 bg-muted rounded w-12"></div>
                <div className="h-4 bg-muted rounded w-24"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsConfig.map((stat) => (
        <Card key={stat.key} className="material-elevation-1 ripple-effect cursor-pointer hover:shadow-md transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground" data-testid={`stat-${stat.key}`}>
                  {stats?.[stat.key] ?? 0}
                </p>
              </div>
              <div className={`w-12 h-12 bg-${stat.color}/10 rounded-full flex items-center justify-center`}>
                <span className={`material-icons text-${stat.color}`}>{stat.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className="text-accent text-sm font-medium">{stat.change}</span>
              <span className="text-muted-foreground text-sm ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

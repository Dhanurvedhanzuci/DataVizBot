import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

declare global {
  interface Window {
    Chart: any;
  }
}

export default function ChartsSection() {
  const speakerChartRef = useRef<HTMLCanvasElement>(null);
  const trendsChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Load Chart.js from CDN
    if (!window.Chart) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
      script.onload = () => initializeCharts();
      document.head.appendChild(script);
    } else {
      initializeCharts();
    }
  }, []);

  const initializeCharts = () => {
    if (!window.Chart || !speakerChartRef.current || !trendsChartRef.current) return;

    // Speaker Activity Chart
    new window.Chart(speakerChartRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Silence'],
        datasets: [{
          data: [40.7, 33.7, 25.6, 12.3],
          backgroundColor: [
            'hsl(207 90% 54%)', // primary
            'hsl(282 83% 51%)', // secondary
            'hsl(142 76% 36%)', // accent
            'hsl(215.4 16.3% 46.9%)' // muted-foreground
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              color: 'hsl(var(--foreground))'
            }
          }
        }
      }
    });

    // Upload Trends Chart
    new window.Chart(trendsChartRef.current, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Uploads',
          data: [12, 19, 8, 15, 28, 35],
          borderColor: 'hsl(207 90% 54%)',
          backgroundColor: 'hsl(207 90% 54% / 0.1)',
          fill: true,
          tension: 0.4
        }, {
          label: 'Visualizations',
          data: [8, 12, 6, 11, 20, 25],
          borderColor: 'hsl(282 83% 51%)',
          backgroundColor: 'hsl(282 83% 51% / 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              color: 'hsl(var(--foreground))'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'hsl(var(--border))'
            },
            ticks: {
              color: 'hsl(var(--muted-foreground))'
            }
          },
          x: {
            grid: {
              color: 'hsl(var(--border))'
            },
            ticks: {
              color: 'hsl(var(--muted-foreground))'
            }
          }
        }
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Mobile: Stack charts vertically, Desktop: Side by side */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        <Card className="material-elevation-1 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 sm:px-6">
            <CardTitle className="text-base sm:text-lg font-semibold truncate">
              Speaker Activity Analysis
            </CardTitle>
            <Button variant="ghost" size="icon" className="flex-shrink-0" data-testid="button-speaker-chart-menu">
              <span className="material-icons text-muted-foreground">more_vert</span>
            </Button>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
            <div className="h-[250px] sm:h-[300px] w-full">
              <canvas ref={speakerChartRef} data-testid="chart-speaker-activity"></canvas>
            </div>
          </CardContent>
        </Card>
        
        <Card className="material-elevation-1 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 sm:px-6">
            <CardTitle className="text-base sm:text-lg font-semibold truncate">
              Upload Trends
            </CardTitle>
            <Button variant="ghost" size="icon" className="flex-shrink-0" data-testid="button-trends-chart-menu">
              <span className="material-icons text-muted-foreground">more_vert</span>
            </Button>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
            <div className="h-[250px] sm:h-[300px] w-full">
              <canvas ref={trendsChartRef} data-testid="chart-upload-trends"></canvas>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional metrics row for mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: "Active Speakers", value: "3", icon: "record_voice_over", color: "primary" },
          { label: "Avg Speaking Time", value: "2.4m", icon: "schedule", color: "secondary" },
          { label: "Call Duration", value: "8.2m", icon: "timer", color: "accent" },
          { label: "Silence %", value: "12%", icon: "pause", color: "orange" }
        ].map((metric, index) => (
          <Card key={index} className="material-elevation-1">
            <CardContent className="p-3 sm:p-4 text-center">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-${metric.color}/10 rounded-full flex items-center justify-center mx-auto mb-2`}>
                <span className={`material-icons text-${metric.color} text-sm sm:text-base`}>
                  {metric.icon}
                </span>
              </div>
              <p className="text-lg sm:text-xl font-bold text-foreground">
                {metric.value}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {metric.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="material-elevation-1">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-semibold">Speaker Activity Analysis</CardTitle>
          <Button variant="ghost" size="icon" data-testid="button-speaker-chart-menu">
            <span className="material-icons text-muted-foreground">more_vert</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <canvas ref={speakerChartRef} data-testid="chart-speaker-activity"></canvas>
          </div>
        </CardContent>
      </Card>
      
      <Card className="material-elevation-1">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-semibold">Upload Trends</CardTitle>
          <Button variant="ghost" size="icon" data-testid="button-trends-chart-menu">
            <span className="material-icons text-muted-foreground">more_vert</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <canvas ref={trendsChartRef} data-testid="chart-upload-trends"></canvas>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

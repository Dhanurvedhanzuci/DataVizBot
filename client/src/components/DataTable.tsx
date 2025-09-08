import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { DataFile } from "@shared/schema";

const getFileTypeColor = (fileType: string) => {
  switch (fileType.toLowerCase()) {
    case 'audio': return 'bg-primary/10 text-primary';
    case 'video': return 'bg-secondary/10 text-secondary';
    case 'csv': return 'bg-accent/10 text-accent';
    default: return 'bg-muted/10 text-muted-foreground';
  }
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed': return 'bg-accent/10 text-accent';
    case 'processing': return 'bg-orange-500/10 text-orange-500';
    case 'failed': return 'bg-destructive/10 text-destructive';
    default: return 'bg-muted/10 text-muted-foreground';
  }
};

const formatDuration = (seconds?: number) => {
  if (!seconds) return "N/A";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

export default function DataTable() {
  const { data: files, isLoading } = useQuery<DataFile[]>({
    queryKey: ["/api/data-files"],
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  return (
    <Card className="material-elevation-1 overflow-hidden">
      <CardHeader className="border-b border-border">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Data Analysis</CardTitle>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" data-testid="button-filter">
              <span className="material-icons text-sm mr-1">filter_list</span>
              Filter
            </Button>
            <Button size="sm" data-testid="button-new-analysis">
              <span className="material-icons text-sm mr-1">add</span>
              New Analysis
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6">
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="h-4 bg-muted rounded w-32 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-16 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-20 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-12 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-20 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-24 animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        ) : files && files.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {files.map((file) => (
                  <TableRow key={file.id}>
                    <TableCell className="font-medium" data-testid={`file-name-${file.id}`}>
                      {file.fileName}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getFileTypeColor(file.fileType)}>
                        {file.fileType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDuration(file.duration ? parseFloat(file.duration) : undefined)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(file.status)}>
                        {file.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {file.createdAt ? new Date(file.createdAt).toLocaleDateString() : "N/A"}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon" data-testid={`button-view-${file.id}`}>
                          <span className="material-icons text-sm">visibility</span>
                        </Button>
                        <Button variant="ghost" size="icon" data-testid={`button-share-${file.id}`}>
                          <span className="material-icons text-sm">share</span>
                        </Button>
                        <Button variant="ghost" size="icon" data-testid={`button-download-${file.id}`}>
                          <span className="material-icons text-sm">download</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons text-2xl text-muted-foreground">upload</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No data files yet</h3>
            <p className="text-muted-foreground mb-4">
              Upload your first file to start analyzing data and creating visualizations.
            </p>
            <Button data-testid="button-upload-first-file">
              <span className="material-icons text-sm mr-2">add</span>
              Upload File
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

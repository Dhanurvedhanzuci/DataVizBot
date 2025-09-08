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
      <CardHeader className="border-b border-border px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="text-base sm:text-lg font-semibold">Recent Data Analysis</CardTitle>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button variant="ghost" size="sm" className="text-xs sm:text-sm" data-testid="button-filter">
              <span className="material-icons text-sm mr-1">filter_list</span>
              <span className="hidden sm:inline">Filter</span>
            </Button>
            <Button size="sm" className="text-xs sm:text-sm" data-testid="button-new-analysis">
              <span className="material-icons text-sm mr-1">add</span>
              <span className="hidden sm:inline">New Analysis</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-4 sm:p-6">
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="h-3 sm:h-4 bg-muted rounded w-24 sm:w-32 animate-pulse"></div>
                  <div className="h-3 sm:h-4 bg-muted rounded w-12 sm:w-16 animate-pulse"></div>
                  <div className="h-3 sm:h-4 bg-muted rounded w-16 sm:w-20 animate-pulse"></div>
                  <div className="h-3 sm:h-4 bg-muted rounded w-8 sm:w-12 animate-pulse"></div>
                  <div className="h-3 sm:h-4 bg-muted rounded w-16 sm:w-20 animate-pulse"></div>
                  <div className="h-3 sm:h-4 bg-muted rounded w-20 sm:w-24 animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        ) : files && files.length > 0 ? (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block">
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
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden">
              <div className="p-4 space-y-4">
                {files.map((file) => (
                  <Card key={file.id} className="border border-border">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate" data-testid={`file-name-${file.id}`}>
                            {file.fileName}
                          </h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className={`${getFileTypeColor(file.fileType)} text-xs`}>
                              {file.fileType}
                            </Badge>
                            <Badge variant="secondary" className={`${getStatusColor(file.status)} text-xs`}>
                              {file.status}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="flex-shrink-0 ml-2">
                          <span className="material-icons text-sm">more_vert</span>
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground mb-3">
                        <div>
                          <span className="block">Duration</span>
                          <span className="font-medium text-foreground">
                            {formatDuration(file.duration ? parseFloat(file.duration) : undefined)}
                          </span>
                        </div>
                        <div>
                          <span className="block">Created</span>
                          <span className="font-medium text-foreground">
                            {file.createdAt ? new Date(file.createdAt).toLocaleDateString() : "N/A"}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="flex-1" data-testid={`button-view-${file.id}`}>
                          <span className="material-icons text-sm mr-1">visibility</span>
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1" data-testid={`button-share-${file.id}`}>
                          <span className="material-icons text-sm mr-1">share</span>
                          Share
                        </Button>
                        <Button variant="outline" size="sm" data-testid={`button-download-${file.id}`}>
                          <span className="material-icons text-sm">download</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="p-8 sm:p-12 text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons text-xl sm:text-2xl text-muted-foreground">upload</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">No data files yet</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 max-w-sm mx-auto">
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

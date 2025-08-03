import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Image, Video } from "lucide-react";
import type { ContentFile } from "@shared/schema";

export default function ContentSection() {
  const { data: files, isLoading } = useQuery<ContentFile[]>({
    queryKey: ["/api/content-files"]
  });

  if (isLoading) {
    return <div className="animate-pulse">Loading content...</div>;
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) {
      return <Image className="w-5 h-5 text-blue-500" />;
    } else if (type.startsWith('video/')) {
      return <Video className="w-5 h-5 text-purple-500" />;
    } else {
      return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getFileTypeDisplay = (type: string) => {
    if (type === 'application/pdf') return 'PDF';
    if (type.startsWith('image/')) return 'Image';
    if (type.startsWith('video/')) return 'Video';
    return 'Document';
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Unknown';
    return new Date(date).toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Content Header */}
      <Card className="glassmorphism">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-custom-text">Content Management</h2>
              <p className="text-gray-600 mt-1">Upload, organize, and manage your digital content</p>
            </div>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Upload className="w-4 h-4 mr-2" />
              Upload Content
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* File Upload Area */}
      <Card className="glassmorphism">
        <CardContent className="p-8">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
            <Upload className="mx-auto w-12 h-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-custom-text mb-2">Drop files here to upload</h3>
            <p className="text-gray-500 mb-4">or click to browse your files</p>
            <Button className="bg-primary text-white hover:bg-primary/90">
              Choose Files
            </Button>
            <p className="text-xs text-gray-400 mt-2">
              Supports: Images, Videos, Documents (Max 10MB each)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Content Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Files</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">{files?.length || 0}</p>
            <p className="text-success text-sm mt-1">+{Math.floor((files?.length || 0) * 0.1)} this week</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Storage Used</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">
              {formatFileSize(files?.reduce((acc, file) => acc + file.size, 0) || 0)}
            </p>
            <p className="text-secondary text-sm mt-1">of 100 GB</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Images</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">
              {files?.filter(f => f.type.startsWith('image/')).length || 0}
            </p>
            <p className="text-accent text-sm mt-1">Media files</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Documents</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">
              {files?.filter(f => !f.type.startsWith('image/') && !f.type.startsWith('video/')).length || 0}
            </p>
            <p className="text-success text-sm mt-1">Text files</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Files */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Recent Files</CardTitle>
        </CardHeader>
        <CardContent>
          {files && files.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {files.map((file) => (
                <div key={file.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-3 mb-3">
                    {getFileIcon(file.type)}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-custom-text truncate">{file.name}</h4>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(file.size)} • {getFileTypeDisplay(file.type)}
                      </p>
                    </div>
                  </div>
                  <div className="mb-3">
                    {file.type.startsWith('image/') ? (
                      <img 
                        src={file.url} 
                        alt={file.name}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getFileIcon(file.type)}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">
                    Uploaded {formatDate(file.uploadedAt)}
                  </p>
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Upload className="mx-auto w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-custom-text mb-2">No files uploaded yet</h3>
              <p className="text-gray-500">Start by uploading your first file using the upload area above.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

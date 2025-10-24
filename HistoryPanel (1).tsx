'use client';

import { GeneratedImage } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface HistoryPanelProps {
  history: GeneratedImage[];
  onSelectImage: (image: GeneratedImage) => void;
  onRegenerateImage: (imageId: string) => void;
  onClearHistory: () => void;
  currentImageId?: string;
}

export function HistoryPanel({
  history,
  onSelectImage,
  onRegenerateImage,
  onClearHistory,
  currentImageId
}: HistoryPanelProps) {
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Ahora';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
  };

  const truncatePrompt = (prompt: string, maxLength: number = 60) => {
    return prompt.length > maxLength ? prompt.slice(0, maxLength) + '...' : prompt;
  };

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Historial</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">Sin historial</h3>
            <p className="text-xs text-gray-600">
              Las imágenes generadas aparecerán aquí
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            Historial ({history.length})
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onClearHistory}>
            Limpiar
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <ScrollArea className="h-96">
          <div className="p-4 space-y-3">
            {history.map((image, index) => (
              <div key={image.id}>
                <div
                  className={`group cursor-pointer p-3 rounded-lg transition-colors hover:bg-gray-50 ${
                    currentImageId === image.id ? 'bg-blue-50 border border-blue-200' : ''
                  }`}
                  onClick={() => onSelectImage(image)}
                >
                  <div className="flex space-x-3">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      <img
                        src={image.url}
                        alt={truncatePrompt(image.prompt, 30)}
                        className="w-12 h-12 rounded-md object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0dba83c5-a8a4-4274-ad2a-07eae56228cf.png`;
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {truncatePrompt(image.prompt)}
                        </h4>
                        <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                          {formatDate(image.createdAt)}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-2">
                        <Badge variant="secondary" className="text-xs px-1 py-0">
                          {image.dimensions.width}×{image.dimensions.height}
                        </Badge>
                        
                        {image.style && (
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            {image.style}
                          </Badge>
                        )}
                        
                        {image.quality && (
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            {image.quality}
                          </Badge>
                        )}
                      </div>

                      {/* Actions - only show on hover */}
                      <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 px-2 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectImage(image);
                          }}
                        >
                          Ver
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 px-2 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRegenerateImage(image.id);
                          }}
                        >
                          Regenerar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {index < history.length - 1 && <Separator className="mt-3" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
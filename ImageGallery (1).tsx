'use client';

import { GeneratedImage } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ImageGalleryProps {
  images: GeneratedImage[];
  currentImage?: GeneratedImage | null;
  onImageSelect?: (image: GeneratedImage) => void;
  onDownload?: (image: GeneratedImage) => void;
  onRegenerate?: (imageId: string) => void;
  onRemove?: (imageId: string) => void;
  className?: string;
}

export function ImageGallery({
  images,
  currentImage,
  onImageSelect,
  onDownload,
  onRegenerate,
  onRemove,
  className
}: ImageGalleryProps) {
  
  const downloadImage = async (image: GeneratedImage) => {
    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `imagen-${image.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      onDownload?.(image);
    } catch (error) {
      console.error('Error downloading image:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (images.length === 0) {
    return (
      <div className={cn('flex flex-col items-center justify-center p-8 text-center', className)}>
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay imágenes generadas</h3>
        <p className="text-gray-600 max-w-sm">
          Comienza ingresando un prompt en el generador para crear tu primera imagen con IA.
        </p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Galería {images.length > 0 && `(${images.length})`}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((image) => (
          <Card 
            key={image.id} 
            className={cn(
              'group cursor-pointer transition-all duration-200 hover:shadow-lg',
              currentImage?.id === image.id && 'ring-2 ring-blue-500'
            )}
            onClick={() => onImageSelect?.(image)}
          >
            <CardContent className="p-0">
              <div className="relative aspect-square overflow-hidden rounded-t-lg">
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a627855a-c35f-4c53-bc1d-e9a98e546db0.png}x${image.dimensions.height}?text=Error+cargando+imagen`;
                  }}
                />
                
                {/* Overlay with actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadImage(image);
                    }}
                    className="bg-white/90 hover:bg-white text-gray-900"
                  >
                    Descargar
                  </Button>
                  
                  {onRegenerate && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRegenerate(image.id);
                      }}
                      className="bg-white/90 hover:bg-white text-gray-900"
                    >
                      Regenerar
                    </Button>
                  )}
                  
                  {onRemove && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(image.id);
                      }}
                      className="bg-red-500/90 hover:bg-red-600 text-white"
                    >
                      Eliminar
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm text-gray-900 font-medium line-clamp-2">
                    {image.prompt}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {image.dimensions.width}×{image.dimensions.height}
                  </Badge>
                  
                  {image.style && (
                    <Badge variant="outline" className="text-xs">
                      {image.style}
                    </Badge>
                  )}
                  
                  {image.quality && (
                    <Badge variant="outline" className="text-xs">
                      {image.quality}
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{formatDate(image.createdAt)}</span>
                  {image.processingTime && (
                    <span>{(image.processingTime / 1000).toFixed(1)}s</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
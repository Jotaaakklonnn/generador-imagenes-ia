'use client';

import { useState } from 'react';
import { ImageGenerator } from '@/components/ImageGenerator';
import { ImageGallery } from '@/components/ImageGallery';
import { SettingsPanel } from '@/components/SettingsPanel';
import { HistoryPanel } from '@/components/HistoryPanel';
import { useImageGeneration } from '@/hooks/useImageGeneration';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

interface SettingsConfig {
  dimensions: { width: number; height: number };
  style?: string;
  quality?: 'standard' | 'high' | 'ultra';
  seed?: number;
}

export default function HomePage() {
  const {
    isGenerating,
    error,
    currentImage,
    history,
    generateImage,
    clearHistory,
    regenerateImage,
    setCurrentImage
  } = useImageGeneration();

  const [settings, setSettings] = useState<SettingsConfig>({
    dimensions: { width: 1024, height: 1024 },
    style: undefined,
    quality: undefined,
    seed: undefined
  });

  const handleGenerate = async (request: any) => {
    try {
      await generateImage(request);
      toast.success('¡Imagen generada exitosamente!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al generar imagen';
      toast.error(errorMessage);
      throw err;
    }
  };

  const handleRegenerate = async (imageId: string) => {
    try {
      await regenerateImage(imageId);
      toast.success('¡Imagen regenerada exitosamente!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al regenerar imagen';
      toast.error(errorMessage);
    }
  };

  const resetSettings = () => {
    setSettings({
      dimensions: { width: 1024, height: 1024 },
      style: undefined,
      quality: undefined,
      seed: undefined
    });
  };

  const handleSettingsChange = (newSettings: SettingsConfig) => {
    setSettings(newSettings);
  };

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Generador de Imágenes IA
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Convierte tus ideas en imágenes espectaculares usando la tecnología más avanzada de inteligencia artificial con FLUX 1.1 Pro
          </p>
          
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>FLUX 1.1 Pro</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>Alta Calidad</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              <span>Generación Rápida</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Generator and Gallery */}
          <div className="lg:col-span-2 space-y-6">
            <ImageGenerator
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              error={error}
              settings={settings}
            />
            
            {(currentImage || history.length > 0) && (
              <ImageGallery
                images={history}
                currentImage={currentImage}
                onImageSelect={setCurrentImage}
                onRegenerate={handleRegenerate}
                className="animate-in fade-in-50 duration-500"
              />
            )}
          </div>

          {/* Right Column - Settings and History */}
          <div className="space-y-6">
            <SettingsPanel
              settings={settings}
              onSettingsChange={handleSettingsChange}
              onReset={resetSettings}
            />
            
            <HistoryPanel
              history={history}
              onSelectImage={setCurrentImage}
              onRegenerateImage={handleRegenerate}
              onClearHistory={clearHistory}
              currentImageId={currentImage?.id}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p className="mb-2">
            Generador de Imágenes IA - Potenciado por tecnología de vanguardia
          </p>
          <div className="flex items-center justify-center space-x-4">
            <span>🎨 Arte Digital</span>
            <span>🤖 Inteligencia Artificial</span>
            <span>⚡ Generación Rápida</span>
            <span>🎯 Alta Precisión</span>
          </div>
        </footer>
      </div>
      
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'white',
            color: '#374151',
            border: '1px solid #e5e7eb',
          },
        }}
      />
    </>
  );
}
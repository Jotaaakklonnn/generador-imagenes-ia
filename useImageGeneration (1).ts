'use client';

import { useState, useCallback } from 'react';
import { ImageGenerationRequest, GeneratedImage } from '@/lib/types';
import { useLocalStorage } from './useLocalStorage';

export function useImageGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useLocalStorage<GeneratedImage[]>('imageGeneration_history', []);

  const generateImage = useCallback(async (request: ImageGenerationRequest) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to generate image');
      }

      // Create GeneratedImage object
      const generatedImage: GeneratedImage = {
        id: Date.now().toString(),
        url: result.imageUrl!,
        prompt: request.prompt,
        dimensions: request.dimensions || { width: 1024, height: 1024 },
        style: request.style,
        quality: request.quality,
        seed: request.seed,
        createdAt: new Date().toISOString(),
        processingTime: result.metadata?.processingTime
      };

      // Set current image
      setCurrentImage(generatedImage);

      // Add to history (keep last 50 images)
      setHistory(prev => {
        const newHistory = [generatedImage, ...prev];
        return newHistory.slice(0, 50);
      });

      return generatedImage;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setIsGenerating(false);
    }
  }, [setHistory]);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  const removeFromHistory = useCallback((imageId: string) => {
    setHistory(prev => prev.filter(img => img.id !== imageId));
  }, [setHistory]);

  const regenerateImage = useCallback(async (imageId: string) => {
    const imageToRegenerate = history.find(img => img.id === imageId);
    if (!imageToRegenerate) {
      throw new Error('Image not found in history');
    }

    const request: ImageGenerationRequest = {
      prompt: imageToRegenerate.prompt,
      dimensions: imageToRegenerate.dimensions,
      style: imageToRegenerate.style,
      quality: imageToRegenerate.quality as 'standard' | 'high' | 'ultra' | undefined,
      // Use different seed for variation
      seed: imageToRegenerate.seed ? imageToRegenerate.seed + 1 : undefined
    };

    return await generateImage(request);
  }, [history, generateImage]);

  return {
    isGenerating,
    error,
    currentImage,
    history,
    generateImage,
    clearHistory,
    removeFromHistory,
    regenerateImage,
    setCurrentImage,
    setError
  };
}
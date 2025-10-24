'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from './LoadingSpinner';
import { ImageGenerationRequest } from '@/lib/types';

interface ImageGeneratorProps {
  onGenerate: (request: ImageGenerationRequest) => Promise<void>;
  isGenerating: boolean;
  error?: string | null;
  settings: {
    dimensions: { width: number; height: number };
    style?: string;
    quality?: 'standard' | 'high' | 'ultra';
    seed?: number;
  };
}

const EXAMPLE_PROMPTS = [
  "Un paisaje de montañas al amanecer con niebla y colores cálidos",
  "Un gato espacial flotando entre nebulosas coloridas",
  "Una ciudad futurista con edificios de cristal y luces neón",
  "Un bosque encantado con árboles brillantes y criaturas mágicas",
  "Un retrato de una persona leyendo bajo la lluvia",
  "Una naturaleza muerta con frutas tropicales y flores exóticas"
];

export function ImageGenerator({ onGenerate, isGenerating, error, settings }: ImageGeneratorProps) {
  const [prompt, setPrompt] = useState('');
  const [showExamples, setShowExamples] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      return;
    }

    const request: ImageGenerationRequest = {
      prompt: prompt.trim(),
      dimensions: settings.dimensions,
      style: settings.style,
      quality: settings.quality,
      seed: settings.seed
    };

    try {
      await onGenerate(request);
    } catch (err) {
      console.error('Generation failed:', err);
    }
  };

  const handleExampleSelect = (examplePrompt: string) => {
    setPrompt(examplePrompt);
    setShowExamples(false);
  };

  const isFormValid = prompt.trim().length > 0 && !isGenerating;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Generador de Imágenes IA</CardTitle>
        <p className="text-sm text-gray-600">
          Describe la imagen que quieres crear con el máximo detalle posible
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="prompt" className="text-sm font-medium">
                Descripción de la imagen
              </Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowExamples(!showExamples)}
                className="text-xs text-blue-600 hover:text-blue-700"
              >
                {showExamples ? 'Ocultar ejemplos' : 'Ver ejemplos'}
              </Button>
            </div>
            
            <Textarea
              id="prompt"
              placeholder="Ej: Un paisaje sereno de montañas al amanecer con niebla dorada, árboles de pino en primer plano, cielo con colores pastel rosa y naranja, estilo fotorealista con alta definición..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
              disabled={isGenerating}
            />
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{prompt.length} caracteres</span>
              {prompt.length < 20 && prompt.length > 0 && (
                <span className="text-amber-600">💡 Intenta ser más específico</span>
              )}
              {prompt.length > 20 && prompt.length < 50 && (
                <span className="text-green-600">✓ Buena descripción</span>
              )}
              {prompt.length >= 50 && (
                <span className="text-green-600">✓ Excelente detalle</span>
              )}
            </div>
          </div>

          {showExamples && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Ejemplos de prompts:</Label>
              <div className="grid gap-2 max-h-48 overflow-y-auto">
                {EXAMPLE_PROMPTS.map((example, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleExampleSelect(example)}
                    className="text-left p-3 text-sm bg-gray-50 hover:bg-gray-100 rounded-md transition-colors border border-gray-200"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-xs font-medium text-gray-700 mb-2">Configuración actual:</div>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div>Dimensiones: {settings.dimensions.width}×{settings.dimensions.height}</div>
              <div>Estilo: {settings.style || 'Automático'}</div>
              <div>Calidad: {settings.quality || 'Automática'}</div>
              <div>Semilla: {settings.seed || 'Aleatoria'}</div>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={!isFormValid}
            size="lg"
          >
            {isGenerating ? (
              <div className="flex items-center space-x-2">
                <LoadingSpinner size="sm" />
                <span>Generando imagen...</span>
              </div>
            ) : (
              'Generar Imagen'
            )}
          </Button>
        </form>

        {isGenerating && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <LoadingSpinner size="sm" />
              <div>
                <div className="text-sm font-medium text-blue-900">
                  Generando tu imagen...
                </div>
                <div className="text-xs text-blue-700">
                  Este proceso puede tomar entre 30 segundos y 5 minutos
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">💡 Consejos para mejores resultados:</h4>
          <ul className="text-xs text-gray-700 space-y-1 list-disc list-inside">
            <li><strong>Sé específico:</strong> Incluye detalles sobre colores, iluminación, composición</li>
            <li><strong>Menciona el estilo:</strong> "estilo fotorealista", "arte digital", "pintura al óleo"</li>
            <li><strong>Describe la atmósfera:</strong> "ambiente sereno", "dramático", "misterioso"</li>
            <li><strong>Incluye calidad:</strong> "alta definición", "8K", "detallado"</li>
            <li><strong>Experimenta:</strong> Prueba diferentes configuraciones y semillas</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
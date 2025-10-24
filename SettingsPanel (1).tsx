'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { DIMENSION_PRESETS, IMAGE_STYLES, QUALITY_OPTIONS } from '@/lib/types';

interface SettingsConfig {
  dimensions: { width: number; height: number };
  style?: string;
  quality?: 'standard' | 'high' | 'ultra';
  seed?: number;
}

interface SettingsPanelProps {
  settings: SettingsConfig;
  onSettingsChange: (settings: SettingsConfig) => void;
  onReset: () => void;
}

export function SettingsPanel({ settings, onSettingsChange, onReset }: SettingsPanelProps) {
  const [customDimensions, setCustomDimensions] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string>('square');

  const handlePresetChange = (presetId: string) => {
    setSelectedPreset(presetId);
    
    if (presetId === 'custom') {
      setCustomDimensions(true);
      return;
    }

    const preset = DIMENSION_PRESETS.find(p => p.id === presetId);
    if (preset) {
      setCustomDimensions(false);
      onSettingsChange({
        ...settings,
        dimensions: { width: preset.width, height: preset.height }
      });
    }
  };

  const handleCustomDimensionsChange = (width: number, height: number) => {
    onSettingsChange({
      ...settings,
      dimensions: { width, height }
    });
  };

  const handleStyleChange = (style: string) => {
    onSettingsChange({
      ...settings,
      style: style === 'none' ? undefined : style
    });
  };

  const handleQualityChange = (quality: string) => {
    onSettingsChange({
      ...settings,
      quality: quality === 'none' ? undefined : quality as 'standard' | 'high' | 'ultra'
    });
  };

  const handleSeedChange = (seedStr: string) => {
    const seed = seedStr.trim() === '' ? undefined : parseInt(seedStr, 10);
    onSettingsChange({
      ...settings,
      seed: isNaN(seed!) ? undefined : seed
    });
  };

  const generateRandomSeed = () => {
    const randomSeed = Math.floor(Math.random() * 1000000);
    onSettingsChange({
      ...settings,
      seed: randomSeed
    });
  };

  const resetSettings = () => {
    setSelectedPreset('square');
    setCustomDimensions(false);
    onReset();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Configuración</CardTitle>
          <Button variant="outline" size="sm" onClick={resetSettings}>
            Resetear
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Dimensions */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Dimensiones</Label>
          
          <Select value={selectedPreset} onValueChange={handlePresetChange}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar dimensiones" />
            </SelectTrigger>
            <SelectContent>
              {DIMENSION_PRESETS.map((preset) => (
                <SelectItem key={preset.id} value={preset.id}>
                  {preset.name} ({preset.aspectRatio})
                </SelectItem>
              ))}
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>

          {customDimensions && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-gray-600">Ancho</Label>
                <Input
                  type="number"
                  min="256"
                  max="2048"
                  value={settings.dimensions.width}
                  onChange={(e) => handleCustomDimensionsChange(
                    parseInt(e.target.value, 10) || 512,
                    settings.dimensions.height
                  )}
                  className="text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-gray-600">Alto</Label>
                <Input
                  type="number"
                  min="256"
                  max="2048"
                  value={settings.dimensions.height}
                  onChange={(e) => handleCustomDimensionsChange(
                    settings.dimensions.width,
                    parseInt(e.target.value, 10) || 512
                  )}
                  className="text-sm"
                />
              </div>
            </div>
          )}

          <div className="text-xs text-gray-500">
            {settings.dimensions.width} × {settings.dimensions.height} píxeles
          </div>
        </div>

        <Separator />

        {/* Style */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Estilo</Label>
          
          <Select value={settings.style || 'none'} onValueChange={handleStyleChange}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar estilo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin estilo específico</SelectItem>
              {IMAGE_STYLES.map((style) => (
                <SelectItem key={style.id} value={style.id}>
                  {style.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {settings.style && (
            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
              {IMAGE_STYLES.find(s => s.id === settings.style)?.description}
            </div>
          )}
        </div>

        <Separator />

        {/* Quality */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Calidad</Label>
          
          <Select value={settings.quality || 'none'} onValueChange={handleQualityChange}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar calidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Automática</SelectItem>
              {QUALITY_OPTIONS.map((quality) => (
                <SelectItem key={quality.id} value={quality.id}>
                  {quality.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {settings.quality && (
            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
              {QUALITY_OPTIONS.find(q => q.id === settings.quality)?.description}
            </div>
          )}
        </div>

        <Separator />

        {/* Seed */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Semilla (Seed)</Label>
          
          <div className="flex space-x-2">
            <Input
              type="number"
              placeholder="Opcional (ej: 12345)"
              value={settings.seed || ''}
              onChange={(e) => handleSeedChange(e.target.value)}
              className="text-sm"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={generateRandomSeed}
              className="whitespace-nowrap"
            >
              Aleatorio
            </Button>
          </div>

          <div className="text-xs text-gray-600">
            La semilla permite reproducir resultados exactos. Déjalo vacío para variación aleatoria.
          </div>
        </div>

        {/* Current Settings Summary */}
        <Separator />
        
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-sm font-medium text-blue-900 mb-1">Configuración actual:</div>
          <div className="text-xs text-blue-800 space-y-1">
            <div>• Dimensiones: {settings.dimensions.width}×{settings.dimensions.height}</div>
            <div>• Estilo: {settings.style ? IMAGE_STYLES.find(s => s.id === settings.style)?.name : 'Automático'}</div>
            <div>• Calidad: {settings.quality ? QUALITY_OPTIONS.find(q => q.id === settings.quality)?.name : 'Automática'}</div>
            <div>• Semilla: {settings.seed || 'Aleatoria'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
export interface ImageGenerationRequest {
  prompt: string;
  dimensions?: {
    width: number;
    height: number;
  };
  style?: string;
  quality?: 'standard' | 'high' | 'ultra';
  seed?: number;
  model?: string;
}

export interface ImageGenerationResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
  metadata?: {
    prompt: string;
    dimensions: {
      width: number;
      height: number;
    };
    style?: string;
    quality?: string;
    seed?: number;
    generatedAt: string;
    processingTime?: number;
  };
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  dimensions: {
    width: number;
    height: number;
  };
  style?: string;
  quality?: string;
  seed?: number;
  createdAt: string;
  processingTime?: number;
}

export interface ImageStyle {
  id: string;
  name: string;
  description: string;
  prompt_suffix: string;
}

export interface DimensionPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export const DIMENSION_PRESETS: DimensionPreset[] = [
  { id: 'square', name: 'Cuadrado', width: 1024, height: 1024, aspectRatio: '1:1' },
  { id: 'landscape', name: 'Paisaje', width: 1920, height: 1080, aspectRatio: '16:9' },
  { id: 'portrait', name: 'Retrato', width: 1080, height: 1920, aspectRatio: '9:16' },
  { id: 'wide', name: 'Panorámico', width: 1920, height: 640, aspectRatio: '3:1' },
  { id: 'instagram', name: 'Instagram Post', width: 1080, height: 1080, aspectRatio: '1:1' },
  { id: 'story', name: 'Instagram Story', width: 1080, height: 1920, aspectRatio: '9:16' },
  { id: 'banner', name: 'Banner Web', width: 1200, height: 400, aspectRatio: '3:1' },
];

export const IMAGE_STYLES: ImageStyle[] = [
  {
    id: 'photorealistic',
    name: 'Fotorealista',
    description: 'Imágenes hiperrealistas con máximo detalle',
    prompt_suffix: ', photorealistic, high quality, detailed, 8k resolution'
  },
  {
    id: 'artistic',
    name: 'Artístico',
    description: 'Estilo pictórico y creativo',
    prompt_suffix: ', artistic style, painterly, creative composition'
  },
  {
    id: 'anime',
    name: 'Anime',
    description: 'Estilo anime/manga japonés',
    prompt_suffix: ', anime style, manga art, japanese animation style'
  },
  {
    id: 'abstract',
    name: 'Abstracto',
    description: 'Arte abstracto y conceptual',
    prompt_suffix: ', abstract art, conceptual, artistic interpretation'
  },
  {
    id: 'minimalist',
    name: 'Minimalista',
    description: 'Diseño limpio y minimalista',
    prompt_suffix: ', minimalist design, clean, simple, modern'
  },
  {
    id: 'cinematic',
    name: 'Cinematográfico',
    description: 'Estilo cinematográfico dramático',
    prompt_suffix: ', cinematic lighting, dramatic composition, movie still'
  }
];

export const QUALITY_OPTIONS = [
  { id: 'standard', name: 'Estándar', description: 'Buena calidad, generación rápida' },
  { id: 'high', name: 'Alta', description: 'Alta calidad, tiempo medio' },
  { id: 'ultra', name: 'Ultra', description: 'Máxima calidad, más tiempo' }
] as const;
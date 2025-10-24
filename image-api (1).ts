import { ImageGenerationRequest, ImageGenerationResponse, IMAGE_STYLES } from './types';

export class ImageAPIClient {
  private readonly endpoint = 'https://oi-server.onrender.com/chat/completions';
  private readonly defaultModel = 'replicate/black-forest-labs/flux-1.1-pro';
  
  private readonly headers = {
    'customerId': 'cus_T74HPEGwb2pana',
    'Content-Type': 'application/json',
    'Authorization': 'Bearer xxx'
  };

  private buildPrompt(request: ImageGenerationRequest): string {
    let enhancedPrompt = request.prompt;
    
    // Add style suffix if specified
    if (request.style) {
      const style = IMAGE_STYLES.find(s => s.id === request.style);
      if (style) {
        enhancedPrompt += style.prompt_suffix;
      }
    }

    // Add quality enhancements
    switch (request.quality) {
      case 'high':
        enhancedPrompt += ', high quality, detailed, sharp focus';
        break;
      case 'ultra':
        enhancedPrompt += ', ultra high quality, extremely detailed, masterpiece, 8k resolution';
        break;
      default:
        enhancedPrompt += ', good quality';
    }

    // Add dimension context for better composition
    if (request.dimensions) {
      const { width, height } = request.dimensions;
      const aspectRatio = width / height;
      
      if (aspectRatio > 1.5) {
        enhancedPrompt += ', wide composition, panoramic view';
      } else if (aspectRatio < 0.8) {
        enhancedPrompt += ', vertical composition, portrait orientation';
      } else {
        enhancedPrompt += ', balanced composition';
      }
    }

    return enhancedPrompt;
  }

  async generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const startTime = Date.now();
    
    try {
      const enhancedPrompt = this.buildPrompt(request);
      
      const payload = {
        model: request.model || this.defaultModel,
        messages: [{
          role: 'user',
          content: enhancedPrompt
        }]
      };

      console.log('Generating image with payload:', payload);

      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', response.status, errorText);
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('API Response:', data);

      // Extract image URL from response
      let imageUrl: string | undefined;
      
      if (data.choices && data.choices[0] && data.choices[0].message) {
        const content = data.choices[0].message.content;
        
        // Try to extract URL from various possible response formats
        if (typeof content === 'string') {
          // Look for URLs in the content
          const urlMatch = content.match(/(https?:\/\/[^\s]+\.(jpg|jpeg|png|webp|gif))/i);
          if (urlMatch) {
            imageUrl = urlMatch[0];
          } else {
            // Sometimes the entire content is just the URL
            if (content.startsWith('http')) {
              imageUrl = content.trim();
            }
          }
        }
      }

      if (!imageUrl) {
        console.error('No image URL found in response:', data);
        throw new Error('No se pudo obtener la URL de la imagen generada');
      }

      const processingTime = Date.now() - startTime;

      return {
        success: true,
        imageUrl,
        metadata: {
          prompt: request.prompt,
          dimensions: request.dimensions || { width: 1024, height: 1024 },
          style: request.style,
          quality: request.quality,
          seed: request.seed,
          generatedAt: new Date().toISOString(),
          processingTime
        }
      };

    } catch (error) {
      console.error('Image generation error:', error);
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido al generar la imagen'
      };
    }
  }

  // Method to validate if an image URL is accessible
  async validateImageUrl(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type');
      return response.ok && (contentType?.startsWith('image/') ?? false);
    } catch {
      return false;
    }
  }
}

export const imageAPI = new ImageAPIClient();
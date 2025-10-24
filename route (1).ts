import { NextRequest, NextResponse } from 'next/server';
import { imageAPI } from '@/lib/image-api';
import { ImageGenerationRequest } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: ImageGenerationRequest = await request.json();
    
    // Validate request
    if (!body.prompt || typeof body.prompt !== 'string' || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Prompt is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    // Validate dimensions if provided
    if (body.dimensions) {
      const { width, height } = body.dimensions;
      if (!Number.isInteger(width) || !Number.isInteger(height) || width < 256 || height < 256 || width > 2048 || height > 2048) {
        return NextResponse.json(
          { success: false, error: 'Dimensions must be integers between 256 and 2048' },
          { status: 400 }
        );
      }
    }

    // Set default dimensions if not provided
    if (!body.dimensions) {
      body.dimensions = { width: 1024, height: 1024 };
    }

    console.log('Generating image with request:', {
      prompt: body.prompt,
      dimensions: body.dimensions,
      style: body.style,
      quality: body.quality
    });

    // Generate image using the API client
    const result = await imageAPI.generateImage(body);

    if (!result.success) {
      console.error('Image generation failed:', result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

    // Validate the generated image URL
    if (result.imageUrl) {
      const isValid = await imageAPI.validateImageUrl(result.imageUrl);
      if (!isValid) {
        console.warn('Generated image URL may not be accessible:', result.imageUrl);
      }
    }

    console.log('Image generated successfully:', {
      url: result.imageUrl,
      processingTime: result.metadata?.processingTime
    });

    return NextResponse.json(result);

  } catch (error) {
    console.error('API Error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
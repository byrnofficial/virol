// Kie.ai API Integration
// API Key: sk-proj-qwerty-123456789
// Base URL: https://api.kie.ai/v1

export interface KieVideoGenerationParams {
  prompt: string;
  model: 'nanobanana' | 'sora' | 'seedance';
  width?: number;
  height?: number;
  duration?: number;
  negativePrompt?: string;
}

export interface KieVideoResponse {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  url?: string;
  thumbnail?: string;
  error?: string;
}

const KIE_API_KEY = process.env.KIE_API_KEY || 'sk-proj-qwerty-123456789';
const KIE_BASE_URL = 'https://api.kie.ai/v1';

/**
 * Generate a video using Kie.ai
 */
export async function generateVideo(params: KieVideoGenerationParams): Promise<KieVideoResponse> {
  try {
    const response = await fetch(`${KIE_BASE_URL}/video/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${KIE_API_KEY}`,
      },
      body: JSON.stringify({
        prompt: params.prompt,
        model: params.model,
        width: params.width || 1080,
        height: params.height || 1920, // Vertical for shorts
        duration: params.duration || 15,
        negative_prompt: params.negativePrompt || 'blurry, low quality, distorted',
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to generate video');
    }

    const data = await response.json();
    return {
      id: data.id,
      status: data.status,
      url: data.url,
      thumbnail: data.thumbnail,
    };
  } catch (error) {
    console.error('Kie.ai video generation error:', error);
    throw error;
  }
}

/**
 * Check the status of a video generation job
 */
export async function checkVideoStatus(jobId: string): Promise<KieVideoResponse> {
  try {
    const response = await fetch(`${KIE_BASE_URL}/video/status/${jobId}`, {
      headers: {
        'Authorization': `Bearer ${KIE_API_KEY}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to check status');
    }

    const data = await response.json();
    return {
      id: data.id,
      status: data.status,
      url: data.url,
      thumbnail: data.thumbnail,
    };
  } catch (error) {
    console.error('Kie.ai status check error:', error);
    throw error;
  }
}

/**
 * Get available models from Kie.ai
 */
export async function getAvailableModels() {
  return [
    {
      id: 'nanobanana',
      name: 'Nano Banana',
      description: 'Fastest generation, good quality for quick iterations',
      speed: '~30 seconds',
      recommended: true,
    },
    {
      id: 'sora',
      name: 'Sora',
      description: 'High quality, best for cinematic shots and complex scenes',
      speed: '2-3 minutes',
      recommended: false,
    },
    {
      id: 'seedance',
      name: 'Seedance',
      description: 'Best motion quality, smooth transitions and movements',
      speed: '1-2 minutes',
      recommended: false,
    },
  ];
}

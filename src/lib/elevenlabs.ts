// Eleven Labs API Integration
// API Key: sk_d2b25f63b6f4a7ac08a3bb5f6532c4ca4dbe04dd15a7c33b
// Base URL: https://api.elevenlabs.io/v1

export interface TTSParams {
  text: string;
  voiceId: string;
  modelId?: string;
  stability?: number;
  similarityBoost?: number;
  style?: number;
  speakerBoost?: boolean;
}

export interface Voice {
  voice_id: string;
  name: string;
  samples: any[];
  category: string;
  fine_tuning: {
    is_allowed_to_fine_tune: boolean;
    finetuning_state: string;
    finetuning_progress: Record<string, any>;
    verification_attempts: any[];
  };
  labels: Record<string, string>;
  description: string | null;
  preview_url: string | null;
  available_for_tiers: string[];
  settings: any | null;
  sharing: any | null;
}

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || 'sk_d2b25f63b6f4a7ac08a3bb5f6532c4ca4dbe04dd15a7c33b';
const ELEVENLABS_BASE_URL = 'https://api.elevenlabs.io/v1';

/**
 * Get all available voices from Eleven Labs
 */
export async function getVoices(): Promise<Voice[]> {
  try {
    const response = await fetch(`${ELEVENLABS_BASE_URL}/voices`, {
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail?.message || 'Failed to fetch voices');
    }

    const data = await response.json();
    return data.voices;
  } catch (error) {
    console.error('Eleven Labs get voices error:', error);
    // Return default voices if API fails
    return getDefaultVoices();
  }
}

/**
 * Generate text-to-speech audio
 */
export async function generateTTS(params: TTSParams): Promise<ArrayBuffer> {
  try {
    const response = await fetch(
      `${ELEVENLABS_BASE_URL}/text-to-speech/${params.voiceId}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': ELEVENLABS_API_KEY,
        },
        body: JSON.stringify({
          text: params.text,
          model_id: params.modelId || 'eleven_multilingual_v2',
          voice_settings: {
            stability: params.stability ?? 0.5,
            similarity_boost: params.similarityBoost ?? 0.75,
            style: params.style ?? 0,
            use_speaker_boost: params.speakerBoost ?? true,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail?.message || 'Failed to generate TTS');
    }

    return await response.arrayBuffer();
  } catch (error) {
    console.error('Eleven Labs TTS error:', error);
    throw error;
  }
}

/**
 * Get voice preview URL
 */
export function getVoicePreviewUrl(voiceId: string): string {
  return `${ELEVENLABS_BASE_URL}/voices/${voiceId}/stream`;
}

/**
 * Get user subscription info
 */
export async function getUserSubscription() {
  try {
    const response = await fetch(`${ELEVENLABS_BASE_URL}/user/subscription`, {
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail?.message || 'Failed to fetch subscription');
    }

    return await response.json();
  } catch (error) {
    console.error('Eleven Labs subscription error:', error);
    throw error;
  }
}

/**
 * Default voices to use if API fails
 */
function getDefaultVoices(): Voice[] {
  return [
    {
      voice_id: 'XB0fDUnXU5powFXDhCwa',
      name: 'Charlotte',
      samples: [],
      category: 'premade',
      fine_tuning: {
        is_allowed_to_fine_tune: true,
        finetuning_state: 'fine_tuned',
        finetuning_progress: {},
        verification_attempts: [],
      },
      labels: { accent: 'american', description: 'calm', age: 'young', gender: 'female' },
      description: 'Calm, soothing female voice',
      preview_url: null,
      available_for_tiers: ['free', 'starter', 'creator', 'pro', 'scale', 'business'],
      settings: null,
      sharing: null,
    },
    {
      voice_id: 'IKne3meq5aSn9XLyUdCD',
      name: 'Josh',
      samples: [],
      category: 'premade',
      fine_tuning: {
        is_allowed_to_fine_tune: true,
        finetuning_state: 'fine_tuned',
        finetuning_progress: {},
        verification_attempts: [],
      },
      labels: { accent: 'american', description: 'deep', age: 'middle_aged', gender: 'male' },
      description: 'Deep, authoritative male voice',
      preview_url: null,
      available_for_tiers: ['free', 'starter', 'creator', 'pro', 'scale', 'business'],
      settings: null,
      sharing: null,
    },
    {
      voice_id: 'ZQe5CZNOzWyzPSCn5a3c',
      name: 'Emma',
      samples: [],
      category: 'premade',
      fine_tuning: {
        is_allowed_to_fine_tune: true,
        finetuning_state: 'fine_tuned',
        finetuning_progress: {},
        verification_attempts: [],
      },
      labels: { accent: 'british', description: 'bright', age: 'young', gender: 'female' },
      description: 'Bright, energetic female voice',
      preview_url: null,
      available_for_tiers: ['free', 'starter', 'creator', 'pro', 'scale', 'business'],
      settings: null,
      sharing: null,
    },
    {
      voice_id: 'TxGEqnHWrfWFTfGW9XjX',
      name: 'James',
      samples: [],
      category: 'premade',
      fine_tuning: {
        is_allowed_to_fine_tune: true,
        finetuning_state: 'fine_tuned',
        finetuning_progress: {},
        verification_attempts: [],
      },
      labels: { accent: 'british', description: 'professional', age: 'middle_aged', gender: 'male' },
      description: 'Professional, warm male voice',
      preview_url: null,
      available_for_tiers: ['free', 'starter', 'creator', 'pro', 'scale', 'business'],
      settings: null,
      sharing: null,
    },
    {
      voice_id: '21m00Tcm4TlvDq8ikWAM',
      name: 'Rachel',
      samples: [],
      category: 'premade',
      fine_tuning: {
        is_allowed_to_fine_tune: true,
        finetuning_state: 'fine_tuned',
        finetuning_progress: {},
        verification_attempts: [],
      },
      labels: { accent: 'american', description: 'conversational', age: 'young', gender: 'female' },
      description: 'Conversational, friendly female',
      preview_url: null,
      available_for_tiers: ['free', 'starter', 'creator', 'pro', 'scale', 'business'],
      settings: null,
      sharing: null,
    },
  ];
}

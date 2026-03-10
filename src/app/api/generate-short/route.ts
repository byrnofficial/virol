import { NextRequest, NextResponse } from 'next/server';
import { generateVideo } from '@/lib/kieai';
import { generateTTS } from '@/lib/elevenlabs';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, script, voiceId, model, generationType } = body;

    // Validate required fields
    if (!prompt || !model) {
      return NextResponse.json(
        { error: 'Missing required fields: prompt and model' },
        { status: 400 }
      );
    }

    // Get the current user
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check user credits
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('credits')
      .eq('id', user.id)
      .single();

    if (userError) {
      return NextResponse.json(
        { error: 'Failed to fetch user data' },
        { status: 500 }
      );
    }

    // Determine credits needed
    const creditsNeeded = generationType === 'ai-video' ? 100 : 75;

    if ((userData?.credits || 0) < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits', creditsNeeded, creditsAvailable: userData?.credits || 0 },
        { status: 402 }
      );
    }

    // Deduct credits
    const { error: creditError } = await supabase
      .from('users')
      .update({ credits: (userData?.credits || 0) - creditsNeeded })
      .eq('id', user.id);

    if (creditError) {
      return NextResponse.json(
        { error: 'Failed to deduct credits' },
        { status: 500 }
      );
    }

    // Start video generation with Kie.ai
    const videoJob = await generateVideo({
      prompt,
      model: model as 'nanobanana' | 'sora' | 'seedance',
      width: 1080,
      height: 1920,
      duration: 15,
    });

    // If voiceover is requested, generate TTS
    let audioUrl: string | null = null;
    if (voiceId && script) {
      try {
        const audioBuffer = await generateTTS({
          text: script,
          voiceId,
          modelId: 'eleven_multilingual_v2',
        });
        
        // Upload audio to storage and get URL
        const audioFileName = `tts-${Date.now()}.mp3`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('audio')
          .upload(`tts/${audioFileName}`, audioBuffer, {
            contentType: 'audio/mpeg',
          });

        if (!uploadError && uploadData) {
          const { data: { publicUrl } } = supabase.storage
            .from('audio')
            .getPublicUrl(`tts/${audioFileName}`);
          audioUrl = publicUrl;
        }
      } catch (ttsError) {
        console.error('TTS generation error:', ttsError);
        // Continue without audio if TTS fails
      }
    }

    // Create a record in the database
    const { data: videoRecord, error: insertError } = await supabase
      .from('videos')
      .insert({
        user_id: user.id,
        prompt,
        script: script || null,
        voice_id: voiceId || null,
        model,
        generation_type: generationType,
        status: 'processing',
        job_id: videoJob.id,
        credits_used: creditsNeeded,
        audio_url: audioUrl,
      })
      .select()
      .single();

    if (insertError) {
      console.error('Failed to create video record:', insertError);
    }

    return NextResponse.json({
      success: true,
      jobId: videoJob.id,
      videoId: videoRecord?.id,
      status: 'processing',
      creditsUsed: creditsNeeded,
      remainingCredits: (userData?.credits || 0) - creditsNeeded,
    });

  } catch (error) {
    console.error('Generate short error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

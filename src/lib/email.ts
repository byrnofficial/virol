// Conditionally import Resend only if API key is available
let resend: any = null

if (process.env.RESEND_API_KEY) {
  try {
    const { Resend } = require('resend')
    resend = new Resend(process.env.RESEND_API_KEY)
  } catch (e) {
    console.warn('Resend package not installed, email features disabled')
  }
}

const FROM_EMAIL = 'VIROL <notifications@muld.xyz>'

export async function sendCreditAlertEmail(to: string, remainingCredits: number) {
  if (!process.env.RESEND_API_KEY) {
    console.log('Resend API key not configured, skipping email notification')
    return { success: false, error: 'Email not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: '⚡ Low Credit Alert - VIROL',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #0a0a0a; color: #ffffff;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #f97316; margin: 0; font-size: 32px; font-weight: 700;">VIROL</h1>
            <p style="color: #9ca3af; margin: 8px 0 0 0;">The Content Viral Machine</p>
          </div>
          
          <div style="background: #1a1a2e; border-radius: 12px; padding: 32px; border: 1px solid #27272a;">
            <div style="text-align: center; margin-bottom: 24px;">
              <div style="width: 64px; height: 64px; background: rgba(249, 115, 22, 0.1); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                <span style="font-size: 32px;">⚡</span>
              </div>
              <h2 style="color: #ffffff; margin: 0 0 8px 0; font-size: 24px;">Running Low on Credits</h2>
              <p style="color: #9ca3af; margin: 0;">You have <strong style="color: #f97316;">${remainingCredits}</strong> credits remaining</p>
            </div>
            
            <p style="color: #d1d5db; line-height: 1.6; margin-bottom: 24px;">
              You're almost out of AI generation credits. Purchase more to keep creating viral content without interruption.
            </p>
            
            <div style="text-align: center; margin-bottom: 24px;">
              <a href="${process.env.NEXT_PUBLIC_SITE_URL}/app/settings?tab=billing" 
                 style="display: inline-block; background: linear-gradient(135deg, #f97316, #fbbf24); color: #000000; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Get More Credits
              </a>
            </div>
            
            <div style="border-top: 1px solid #27272a; padding-top: 20px; margin-top: 24px;">
              <p style="color: #6b7280; font-size: 12px; margin: 0; text-align: center;">
                This is an automated alert. You're receiving this because your VIROL account credit balance is running low.
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 24px;">
            <p style="color: #4b5563; font-size: 12px;">© 2025 VIROL. All rights reserved.</p>
          </div>
        </div>
      `
    })

    if (error) {
      console.error('Failed to send email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error }
  }
}

export async function sendWelcomeEmail(to: string, name: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log('Resend API key not configured, skipping welcome email')
    return { success: false, error: 'Email not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: 'Welcome to VIROL! 🚀',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #0a0a0a; color: #ffffff;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #f97316; margin: 0; font-size: 32px; font-weight: 700;">VIROL</h1>
            <p style="color: #9ca3af; margin: 8px 0 0 0;">The Content Viral Machine</p>
          </div>
          
          <div style="background: #1a1a2e; border-radius: 12px; padding: 32px; border: 1px solid #27272a;">
            <h2 style="color: #ffffff; margin: 0 0 16px 0; font-size: 24px;">Welcome aboard, ${name}! 🎉</h2>
            <p style="color: #d1d5db; line-height: 1.6; margin-bottom: 24px;">
              You've just unlocked the power of AI-driven viral content creation. Here's what's waiting for you:
            </p>
            
            <div style="background: rgba(249, 115, 22, 0.1); border-left: 4px solid #f97316; padding: 16px; margin-bottom: 24px;">
              <p style="color: #fbbf24; margin: 0; font-weight: 600;">🎁 50 free credits to get started</p>
            </div>
            
            <div style="margin-bottom: 24px;">
              <h3 style="color: #f97316; margin: 0 0 12px 0; font-size: 16px;">Quick Start Guide:</h3>
              <ol style="color: #d1d5db; line-height: 1.8; margin: 0; padding-left: 20px;">
                <li>Create your first AI-generated script</li>
                <li>Generate eye-catching thumbnails</li>
                <li>Optimize your SEO with AI suggestions</li>
                <li>Hit publish and watch the views roll in</li>
              </ol>
            </div>
            
            <div style="text-align: center;">
              <a href="${process.env.NEXT_PUBLIC_SITE_URL}/app" 
                 style="display: inline-block; background: linear-gradient(135deg, #f97316, #fbbf24); color: #000000; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Start Creating
              </a>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 24px;">
            <p style="color: #4b5563; font-size: 12px;">© 2025 VIROL. All rights reserved.</p>
          </div>
        </div>
      `
    })

    if (error) {
      console.error('Failed to send welcome email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Welcome email send error:', error)
    return { success: false, error }
  }
}

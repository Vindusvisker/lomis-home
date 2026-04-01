import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export interface SupportEmailData {
  name: string
  email: string
  subject: string
  priority: string
  message: string
}

export async function sendSupportEmail(data: SupportEmailData) {
  try {
    const name = escapeHtml(data.name)
    const email = escapeHtml(data.email)
    const subject = escapeHtml(data.subject)
    const message = escapeHtml(data.message)
    const { priority } = data

    // Map priority to visual indicator
    const priorityMap: Record<string, { label: string; color: string }> = {
      low: { label: 'Lav', color: '#10b981' },
      normal: { label: 'Normal', color: '#3b82f6' },
      high: { label: 'Høy', color: '#f59e0b' },
      urgent: { label: 'Kritisk', color: '#ef4444' },
    }

    const priorityInfo = priorityMap[priority] || priorityMap.normal

    // Create HTML email
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              border-radius: 10px 10px 0 0;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              background: #f9fafb;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .field {
              margin-bottom: 20px;
              background: white;
              padding: 15px;
              border-radius: 8px;
              border-left: 4px solid #667eea;
            }
            .field-label {
              font-weight: 600;
              color: #4b5563;
              font-size: 12px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 5px;
            }
            .field-value {
              color: #111827;
              font-size: 16px;
            }
            .priority-badge {
              display: inline-block;
              padding: 6px 16px;
              border-radius: 20px;
              font-weight: 600;
              font-size: 14px;
              color: white;
            }
            .message-content {
              white-space: pre-wrap;
              line-height: 1.8;
            }
            .footer {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #e5e7eb;
              text-align: center;
              color: #6b7280;
              font-size: 14px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>📧 Ny Support Henvendelse</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="field-label">Fra</div>
              <div class="field-value">${name}</div>
            </div>

            <div class="field">
              <div class="field-label">E-post</div>
              <div class="field-value">
                <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
              </div>
            </div>

            <div class="field">
              <div class="field-label">Emne</div>
              <div class="field-value">${subject}</div>
            </div>

            <div class="field">
              <div class="field-label">Prioritet</div>
              <div class="field-value">
                <span class="priority-badge" style="background-color: ${priorityInfo.color};">
                  ${priorityInfo.label}
                </span>
              </div>
            </div>

            <div class="field">
              <div class="field-label">Melding</div>
              <div class="field-value message-content">${message}</div>
            </div>

            <div class="footer">
              Sendt via Lomis Support Form • ${new Date().toLocaleString('nb-NO', { dateStyle: 'long', timeStyle: 'short' })}
            </div>
          </div>
        </body>
      </html>
    `

    // Send email via Resend
    const response = await resend.emails.send({
      from: 'Lomis Support <noreply@lomis.no>',
      to: 'kontakt@lomis.no',
      replyTo: email, // Allow you to reply directly to the sender
      subject: `[${priorityInfo.label}] ${data.subject}`,
      html: htmlContent,
    })

    if (response.error) {
      console.error('Resend error:', response.error)
      return { success: false, error: response.error.message }
    }

    return { success: true, messageId: response.data?.id }
  } catch (error) {
    console.error('Failed to send email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    }
  }
}

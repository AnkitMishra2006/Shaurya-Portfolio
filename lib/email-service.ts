// Email service configuration and utilities
export const EMAIL_API_URL = "https://mail-sender-snowy.vercel.app/api/send-email"

export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface EmailResponse {
  success: boolean
  message: string
  details?: {
    to: string
    subject: string
    sentAt: string
  }
  errors?: Array<{
    field: string
    message: string
  }>
}

// Create email template for contact form submissions
export function createEmailTemplate(formData: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Portfolio Contact Message</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #1A2633;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #F7F7F8;
        }
        .container {
          background-color: white;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          border-top: 4px solid #C1A15C;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid #E4DED7;
        }
        .header h1 {
          color: #1A2633;
          margin: 0;
          font-size: 24px;
        }
        .header p {
          color: #5C6770;
          margin: 5px 0 0 0;
          font-size: 14px;
        }
        .field {
          margin-bottom: 20px;
          padding: 15px;
          background-color: #F7F7F8;
          border-radius: 8px;
          border-left: 4px solid #C1A15C;
        }
        .field-label {
          font-weight: bold;
          color: #1A2633;
          margin-bottom: 5px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .field-value {
          color: #5C6770;
          font-size: 16px;
          word-wrap: break-word;
        }
        .message-field {
          background-color: #E4DED7;
          border-left-color: #7C2636;
        }
        .message-field .field-value {
          white-space: pre-wrap;
          line-height: 1.8;
        }
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 2px solid #E4DED7;
          text-align: center;
          color: #5C6770;
          font-size: 12px;
        }
        .timestamp {
          background-color: #1A2633;
          color: #F7F7F8;
          padding: 10px;
          border-radius: 5px;
          text-align: center;
          margin-top: 20px;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📧 New Portfolio Contact Message</h1>
          <p>Message received from Shaurya Shandilya's Portfolio</p>
        </div>
        
        <div class="field">
          <div class="field-label">👤 Full Name</div>
          <div class="field-value">${formData.name}</div>
        </div>
        
        <div class="field">
          <div class="field-label">📧 Email Address</div>
          <div class="field-value">
            <a href="mailto:${formData.email}" style="color: #C1A15C; text-decoration: none;">
              ${formData.email}
            </a>
          </div>
        </div>
        
        <div class="field message-field">
          <div class="field-label">💬 Message</div>
          <div class="field-value">${formData.message}</div>
        </div>
        
        <div class="timestamp">
          📅 Received on ${new Date().toLocaleString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZoneName: "short",
          })}
        </div>
        
        <div class="footer">
          <p>This message was sent through the contact form on Shaurya Shandilya's Portfolio</p>
          <p>Please reply directly to <strong>${formData.email}</strong> to respond to this inquiry.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

// Send email using the API
export async function sendContactEmail(formData: ContactFormData): Promise<EmailResponse> {
  try {
    const emailContent = createEmailTemplate(formData)

    const response = await fetch(EMAIL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        toEmail: "shauryashandilya45@gmail.com", // Portfolio owner's email
        emailContent: emailContent,
        subject: `📧 New Portfolio Message from ${formData.name}`,
        fromName: "Portfolio Contact Form",
      }),
    })

    const data: EmailResponse = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Failed to send email")
    }

    return data
  } catch (error) {
    console.error("Email sending error:", error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to send message. Please try again.",
    }
  }
}

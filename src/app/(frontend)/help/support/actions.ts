'use server'

import { sendSupportEmail, type SupportEmailData } from '@/utilities/sendEmail'

export async function submitSupportForm(data: SupportEmailData) {
  // Server-side validation
  if (!data.name || !data.email || !data.subject || !data.message) {
    return {
      success: false,
      error: 'Alle påkrevde felt må fylles ut',
    }
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(data.email)) {
    return {
      success: false,
      error: 'Ugyldig e-postadresse',
    }
  }

  // Send the email
  const result = await sendSupportEmail(data)

  return result
}

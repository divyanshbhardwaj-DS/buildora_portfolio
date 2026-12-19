import { siteConfig } from '../config/site'

export interface ContactPayload {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
}

export type ContactField = keyof ContactPayload
export type FieldErrors = Partial<Record<ContactField, string>>

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'mailto'; mailtoUrl: string }
  | { status: 'error'; message: string }

export const MESSAGE_MAX = 1200
export const MESSAGE_MIN = 10

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_MAX = 80
const EMAIL_MAX = 160

/** Validates the contact form and returns a map of human-friendly field errors. */
export function validateContact(values: ContactPayload): FieldErrors {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Please tell us your name.'
  } else if (name.length < 2) {
    errors.name = 'Your name should be at least 2 characters.'
  } else if (name.length > NAME_MAX) {
    errors.name = `Please keep your name under ${NAME_MAX} characters.`
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, like you@company.com.'
  }

  if (!values.projectType) {
    errors.projectType = 'Choose the type of project you have in mind.'
  }

  if (!values.budget) {
    errors.budget = 'Pick an approximate budget range — a rough idea is fine.'
  }

  if (!message) {
    errors.message = 'Tell us a little about your project.'
  } else if (message.length < MESSAGE_MIN) {
    errors.message = `Please add a bit more detail (at least ${MESSAGE_MIN} characters).`
  } else if (message.length > MESSAGE_MAX) {
    errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`
  }

  return errors
}

function cleanPayload(values: ContactPayload): ContactPayload {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    projectType: values.projectType,
    budget: values.budget,
    message: values.message.trim(),
  }
}

/** Builds a readable plain-text summary of an enquiry. */
export function buildMessageSummary(values: ContactPayload): string {
  const payload = cleanPayload(values)
  return [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Project type: ${payload.projectType}`,
    `Budget: ${payload.budget}`,
    '',
    payload.message,
  ].join('\n')
}

/** Creates a pre-filled mailto: link addressed to the configured studio inbox. */
export function buildMailtoUrl(values: ContactPayload): string {
  const payload = cleanPayload(values)
  const subject = `Project enquiry — ${payload.projectType} (${payload.name})`
  const body = buildMessageSummary(payload)
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function openMailto(url: string): void {
  // Using a temporary anchor is more reliable than setting window.location
  // directly (keeps the page state intact in browsers that stay open).
  const link = document.createElement('a')
  link.href = url
  link.rel = 'noopener noreferrer'
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

/**
 * Sends the enquiry.
 *
 * - When `VITE_CONTACT_ENDPOINT` is configured, the payload is POSTed as JSON.
 * - When it is empty, the visitor's email client is opened with a pre-filled
 *   draft addressed to `siteConfig.email` and the call resolves as `mailto`.
 * - The honeypot field silently discards bot submissions.
 */
export async function submitInquiry(
  values: ContactPayload,
  honeypot = '',
): Promise<SubmitResult> {
  // Bots that fill the hidden honeypot get a fake success and nothing is sent.
  if (honeypot.trim().length > 0) {
    return { status: 'sent' }
  }

  const payload = cleanPayload(values)
  const endpoint = siteConfig.contactEndpoint.trim()

  if (!endpoint) {
    const mailtoUrl = buildMailtoUrl(payload)
    try {
      openMailto(mailtoUrl)
    } catch {
      // Even if the anchor click is blocked, the UI offers the link again.
    }
    return { status: 'mailto', mailtoUrl }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...payload, _gotcha: honeypot }),
      signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
        ? AbortSignal.timeout(15000)
        : undefined,
    })

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    }

    return { status: 'sent' }
  } catch {
    return {
      status: 'error',
      message:
        'We could not send your message right now. Please try again, or email us directly — your details are still in the form.',
    }
  }
}

import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react'
import { siteConfig } from '../config/site'
import { budgetRanges, projectTypes } from '../data/content'
import {
  buildMailtoUrl,
  buildMessageSummary,
  MESSAGE_MAX,
  submitInquiry,
  validateContact,
  type ContactField,
  type ContactPayload,
  type FieldErrors,
} from '../lib/contact'
import { Magnetic } from './ui/Magnetic'
import { Reveal } from './ui/Reveal'
import { SocialLinks } from './ui/SocialLinks'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './Contact.module.css'

type FormStatus = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error'
type CopyState = 'idle' | 'copied' | 'failed'

const INITIAL_VALUES: ContactPayload = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
}

const FIELD_ORDER: ContactField[] = ['name', 'email', 'projectType', 'budget', 'message']
const COUNTER_WARN_AT = MESSAGE_MAX - 120

const nextSteps = [
  'We read every enquiry personally — no bots, no ticket queues.',
  'You get a reply with first thoughts and clear next steps.',
  'If it is a good fit, we book a short intro call to talk scope.',
]

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy path below.
  }

  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    area.style.top = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}

export function Contact() {
  const [values, setValues] = useState<ContactPayload>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({})
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [mailtoUrl, setMailtoUrl] = useState('')
  const [copied, setCopied] = useState<CopyState>('idle')

  const fieldRefs = useRef<Partial<Record<ContactField, HTMLElement | null>>>({})
  const resultRef = useRef<HTMLDivElement>(null)

  // Move focus to the confirmation panel so keyboard and screen-reader users
  // land on the outcome after the form is replaced.
  useEffect(() => {
    if (status === 'sent' || status === 'mailto') {
      resultRef.current?.focus({ preventScroll: true })
    }
  }, [status])

  const setFieldError = (field: ContactField, message: string | undefined) => {
    setErrors((previous) => {
      const next = { ...previous }
      if (message) next[field] = message
      else delete next[field]
      return next
    })
  }

  const handleChange = (field: ContactField, value: string) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)

    if (touched[field]) {
      setFieldError(field, validateContact(nextValues)[field])
    }

    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  const handleBlur = (field: ContactField) => {
    setTouched((previous) => ({ ...previous, [field]: true }))
    setFieldError(field, validateContact(values)[field])
  }

  const focusFirstInvalid = (nextErrors: FieldErrors) => {
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (!firstInvalid) return
    window.requestAnimationFrame(() => {
      fieldRefs.current[firstInvalid]?.focus()
    })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, projectType: true, budget: true, message: true })

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(nextErrors)
      return
    }

    setStatus('submitting')
    setErrorMessage('')
    setCopied('idle')

    const result = await submitInquiry(values, honeypot)

    if (result.status === 'sent') {
      setStatus('sent')
    } else if (result.status === 'mailto') {
      setMailtoUrl(result.mailtoUrl)
      setStatus('mailto')
    } else {
      setErrorMessage(result.message)
      setStatus('error')
    }
  }

  const resetForm = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
    setHoneypot('')
    setErrorMessage('')
    setMailtoUrl('')
    setCopied('idle')
    setStatus('idle')
    window.requestAnimationFrame(() => {
      fieldRefs.current.name?.focus()
    })
  }

  const handleCopy = async () => {
    const ok = await copyText(buildMessageSummary(values))
    setCopied(ok ? 'copied' : 'failed')
  }

  const firstName = values.name.trim().split(/\s+/)[0] || 'there'
  const messageLength = values.message.length
  const mailtoFallback = buildMailtoUrl(values)
  const showForm = status !== 'sent' && status !== 'mailto'

  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          {/* ------------------------------------------------ Left column */}
          <div>
            <Reveal variant="left" className={styles.infoInner}>
              <span className="eyebrow">Start a project</span>
              <h2 id="contact-title" className={styles.title}>
                Have an idea? <span className="gradText">Let&apos;s build it together.</span>
              </h2>
              <p className={styles.lead}>
                Tell us a little about what you want to create. Whether you have a detailed brief
                or just a rough idea, we will help you shape the next step — no pressure, no
                jargon.
              </p>

              <a
                className={styles.emailCard}
                href={`mailto:${siteConfig.email}`}
                aria-label={`Email Buildora Studio at ${siteConfig.email}`}
              >
                <span className={styles.emailIcon} aria-hidden="true">
                  <Mail size={21} strokeWidth={1.8} />
                </span>
                <span className={styles.emailBody}>
                  <span className={styles.emailLabel}>Prefer email?</span>
                  <span className={styles.emailAddress}>{siteConfig.email}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={2} className={styles.emailArrow} aria-hidden="true" />
              </a>

              <p className={styles.responseTime}>
                <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
                {siteConfig.responseTime}
              </p>

              <div className={styles.next}>
                <p className={styles.nextTitle}>What happens next</p>
                <ul className={styles.nextList}>
                  {nextSteps.map((step, index) => (
                    <li key={step}>
                      <span className={styles.nextNum} aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.socialRow}>
                <span className={styles.socialLabel}>Find us online</span>
                <SocialLinks label="Buildora Studio on social media" />
              </div>
            </Reveal>
          </div>

          {/* ----------------------------------------------- Right column */}
          <Reveal variant="right" delay={110} className={styles.formCol}>
            <SpotlightCard className={`card ${styles.formCard}`}>
              {showForm && (
                <>
                  <div className={styles.formHead}>
                    <h3 className={styles.formTitle}>Tell us about your project</h3>
                    <p className={styles.formSub}>
                      Fields marked with <span aria-hidden="true">*</span>
                      <span className="srOnly">an asterisk</span> are required.
                    </p>
                  </div>

                  {status === 'error' && (
                    <div className={styles.banner} role="alert">
                      <AlertCircle size={17} className={styles.bannerIcon} aria-hidden="true" />
                      <p className={styles.bannerText}>
                        {errorMessage} You can also email{' '}
                        <a href={mailtoFallback}>{siteConfig.email}</a>.
                      </p>
                    </div>
                  )}

                  <form className={styles.form} onSubmit={handleSubmit} noValidate aria-busy={status === 'submitting'}>
                    <div className={styles.fields}>
                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="contact-name" className={styles.label}>
                            Full name <span className={styles.req} aria-hidden="true">*</span>
                          </label>
                          <div className={styles.control}>
                            <User size={16} className={styles.controlIcon} aria-hidden="true" />
                            <input
                              ref={(el) => {
                                fieldRefs.current.name = el
                              }}
                              id="contact-name"
                              name="name"
                              type="text"
                              className={`${styles.input} ${errors.name ? styles.invalid : ''}`}
                              placeholder="Alex Morgan"
                              autoComplete="name"
                              maxLength={80}
                              value={values.name}
                              onChange={(event) => handleChange('name', event.target.value)}
                              onBlur={() => handleBlur('name')}
                              aria-required="true"
                              aria-invalid={errors.name ? true : undefined}
                              aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            />
                          </div>
                          {errors.name && (
                            <p id="contact-name-error" className={styles.error}>
                              <AlertCircle size={13} aria-hidden="true" />
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="contact-email" className={styles.label}>
                            Email address <span className={styles.req} aria-hidden="true">*</span>
                          </label>
                          <div className={styles.control}>
                            <AtSign size={16} className={styles.controlIcon} aria-hidden="true" />
                            <input
                              ref={(el) => {
                                fieldRefs.current.email = el
                              }}
                              id="contact-email"
                              name="email"
                              type="email"
                              inputMode="email"
                              className={`${styles.input} ${errors.email ? styles.invalid : ''}`}
                              placeholder="alex@company.com"
                              autoComplete="email"
                              maxLength={160}
                              value={values.email}
                              onChange={(event) => handleChange('email', event.target.value)}
                              onBlur={() => handleBlur('email')}
                              aria-required="true"
                              aria-invalid={errors.email ? true : undefined}
                              aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            />
                          </div>
                          {errors.email && (
                            <p id="contact-email-error" className={styles.error}>
                              <AlertCircle size={13} aria-hidden="true" />
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="contact-project-type" className={styles.label}>
                            Project type <span className={styles.req} aria-hidden="true">*</span>
                          </label>
                          <div className={styles.control}>
                            <select
                              ref={(el) => {
                                fieldRefs.current.projectType = el
                              }}
                              id="contact-project-type"
                              name="projectType"
                              className={`${styles.select} ${!values.projectType ? styles.selectEmpty : ''} ${
                                errors.projectType ? styles.invalid : ''
                              }`}
                              value={values.projectType}
                              onChange={(event) => handleChange('projectType', event.target.value)}
                              onBlur={() => handleBlur('projectType')}
                              aria-required="true"
                              aria-invalid={errors.projectType ? true : undefined}
                              aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
                            >
                              <option value="" disabled>
                                Select a project type
                              </option>
                              {projectTypes.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                            <ChevronDown size={17} className={styles.chevron} aria-hidden="true" />
                          </div>
                          {errors.projectType && (
                            <p id="contact-project-type-error" className={styles.error}>
                              <AlertCircle size={13} aria-hidden="true" />
                              {errors.projectType}
                            </p>
                          )}
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="contact-budget" className={styles.label}>
                            Budget range <span className={styles.req} aria-hidden="true">*</span>
                          </label>
                          <div className={styles.control}>
                            <select
                              ref={(el) => {
                                fieldRefs.current.budget = el
                              }}
                              id="contact-budget"
                              name="budget"
                              className={`${styles.select} ${!values.budget ? styles.selectEmpty : ''} ${
                                errors.budget ? styles.invalid : ''
                              }`}
                              value={values.budget}
                              onChange={(event) => handleChange('budget', event.target.value)}
                              onBlur={() => handleBlur('budget')}
                              aria-required="true"
                              aria-invalid={errors.budget ? true : undefined}
                              aria-describedby={errors.budget ? 'contact-budget-error' : undefined}
                            >
                              <option value="" disabled>
                                Select a budget range
                              </option>
                              {budgetRanges.map((range) => (
                                <option key={range} value={range}>
                                  {range}
                                </option>
                              ))}
                            </select>
                            <ChevronDown size={17} className={styles.chevron} aria-hidden="true" />
                          </div>
                          {errors.budget && (
                            <p id="contact-budget-error" className={styles.error}>
                              <AlertCircle size={13} aria-hidden="true" />
                              {errors.budget}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="contact-message" className={styles.label}>
                          Project details <span className={styles.req} aria-hidden="true">*</span>
                        </label>
                        <div className={styles.control}>
                          <textarea
                            ref={(el) => {
                              fieldRefs.current.message = el
                            }}
                            id="contact-message"
                            name="message"
                            rows={5}
                            className={`${styles.textarea} ${errors.message ? styles.invalid : ''}`}
                            placeholder="What are you building, who is it for, and when would you like to launch?"
                            maxLength={MESSAGE_MAX}
                            value={values.message}
                            onChange={(event) => handleChange('message', event.target.value)}
                            onBlur={() => handleBlur('message')}
                            aria-required="true"
                            aria-invalid={errors.message ? true : undefined}
                            aria-describedby={
                              errors.message ? 'contact-message-error contact-message-count' : 'contact-message-count'
                            }
                          />
                        </div>
                        <div className={styles.textareaMeta}>
                          {errors.message ? (
                            <p id="contact-message-error" className={styles.error}>
                              <AlertCircle size={13} aria-hidden="true" />
                              {errors.message}
                            </p>
                          ) : (
                            <span className={styles.hint}>Goals, timeline, links — anything helps.</span>
                          )}
                          <span
                            id="contact-message-count"
                            className={`${styles.counter} ${messageLength > COUNTER_WARN_AT ? styles.counterWarn : ''}`}
                            aria-label={`${messageLength} of ${MESSAGE_MAX} characters used`}
                          >
                            {messageLength}/{MESSAGE_MAX}
                          </span>
                        </div>
                      </div>

                      {/* Honeypot: hidden from people, tempting to bots. */}
                      <div className={styles.hp} aria-hidden="true">
                        <label htmlFor="contact-company">Company</label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(event) => setHoneypot(event.target.value)}
                        />
                      </div>
                    </div>

                    <div className={styles.actions}>
                      <Magnetic strength={6} className={styles.submitWrap}>
                        <button
                          type="submit"
                          className={`btn btn--primary btn--lg ${styles.submit}`}
                          disabled={status === 'submitting'}
                        >
                          {status === 'submitting' ? (
                            <>
                              Sending
                              <Loader2 size={17} className={styles.spinner} aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              Send message
                              <Send size={16} strokeWidth={2.1} aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </Magnetic>
                      <p className={styles.privacy}>
                        <ShieldCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                        Your details are only used to reply to this enquiry. No newsletters, no
                        sharing.
                      </p>
                    </div>
                  </form>
                </>
              )}

              {status === 'sent' && (
                <div ref={resultRef} className={styles.result} role="status" tabIndex={-1}>
                  <span className={styles.resultIcon} aria-hidden="true">
                    <CheckCircle2 size={30} strokeWidth={1.8} />
                  </span>
                  <h3 className={styles.resultTitle}>Message sent — thank you, {firstName}!</h3>
                  <p className={styles.resultText}>
                    Your enquiry is on its way to our inbox. {siteConfig.responseTime} We will come
                    back with first thoughts and clear next steps.
                  </p>
                  <div className={styles.resultActions}>
                    <button type="button" className="btn btn--ghost" onClick={resetForm}>
                      Send another message
                    </button>
                  </div>
                </div>
              )}

              {status === 'mailto' && (
                <div ref={resultRef} className={styles.result} role="status" tabIndex={-1}>
                  <span className={`${styles.resultIcon} ${styles.resultIconMail}`} aria-hidden="true">
                    <Mail size={30} strokeWidth={1.8} />
                  </span>
                  <h3 className={styles.resultTitle}>One last step — send the email</h3>
                  <p className={styles.resultText}>
                    We have opened a pre-filled draft in your email app addressed to{' '}
                    <strong>{siteConfig.email}</strong>. If nothing opened, use the buttons below to
                    try again or copy your message into any inbox.
                  </p>
                  <div className={styles.resultActions}>
                    <a className="btn btn--primary" href={mailtoUrl}>
                      Open email draft
                      <Mail size={17} strokeWidth={2} aria-hidden="true" />
                    </a>
                    <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                      {copied === 'copied' ? (
                        <>
                          Copied to clipboard
                          <Check size={17} strokeWidth={2.2} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Copy message details
                          <Copy size={16} strokeWidth={2} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={resetForm}>
                      Start over
                    </button>
                  </div>
                  <p className={styles.resultNote}>
                    {copied === 'copied' &&
                      'Message details copied — paste them into an email to ' + siteConfig.email + '.'}
                    {copied === 'failed' &&
                      'Your browser blocked copying. Please copy the text from the email draft instead.'}
                    {copied === 'idle' &&
                      'Prefer to write from scratch? Just email ' + siteConfig.email + ' directly.'}
                  </p>
                </div>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import { useState, type FormEvent } from 'react';
import { getSafeExternalUrl, PROFILE } from '../data/profile';
import { useCopyText } from '../hooks/useCopyText';
import type { Dictionary } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
} from './Icons';

interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly website: string;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

type SubmitState =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly mode: 'endpoint' | 'mailto' }
  | { readonly status: 'error'; readonly message: string };

const DEFAULT_CONTACT_ENDPOINT = '/api/contact';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: ContactFormValues, errors: Dictionary['contact']['errors']): FieldErrors {
  const result: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    result.name = errors.nameRequired;
  } else if (name.length < 2) {
    result.name = errors.nameShort;
  }

  if (!email) {
    result.email = errors.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    result.email = errors.emailInvalid;
  }

  if (!message) {
    result.message = errors.messageRequired;
  } else if (message.length < 10) {
    result.message = errors.messageShort;
  }

  return result;
}

function buildMailtoHref(values: ContactFormValues): string {
  const subject = `Portfolio inquiry from ${values.name.trim()}`;
  const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface ContactProps {
  readonly message: string;
  readonly onMessageChange: (next: string) => void;
}

export function Contact({ message, onMessageChange }: ContactProps) {
  const { locale, t } = useLocale();
  const { status: copyStatus, copy } = useCopyText();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [touched, setTouched] = useState<Partial<Record<'name' | 'email' | 'message', boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const values: ContactFormValues = { name, email, message, website };
  const allErrors = validateForm(values, t.contact.errors);
  const visibleErrors: FieldErrors = {
    name: touched.name ? allErrors.name : undefined,
    email: touched.email ? allErrors.email : undefined,
    message: touched.message ? allErrors.message : undefined,
  };

  const endpointUrl =
    getSafeExternalUrl(import.meta.env.VITE_CONTACT_ENDPOINT) ?? DEFAULT_CONTACT_ENDPOINT;
  const isSubmitting = submitState.status === 'loading';

  const submitForm = async () => {
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    if (website.trim().length > 0) {
      setSubmitState({ status: 'success', mode: 'endpoint' });
      return;
    }

    setSubmitState({ status: 'loading' });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          locale,
        }),
        signal: controller.signal,
      });

      if (
        response.status === 503 ||
        (endpointUrl === DEFAULT_CONTACT_ENDPOINT && response.status === 404)
      ) {
        window.location.href = buildMailtoHref(values);
        setSubmitState({ status: 'success', mode: 'mailto' });
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setName('');
      setEmail('');
      onMessageChange('');
      setTouched({});
      setSubmitState({ status: 'success', mode: 'endpoint' });
    } catch (error) {
      const isAbort = error instanceof DOMException && error.name === 'AbortError';
      setSubmitState({
        status: 'error',
        message: isAbort ? t.contact.errors.networkTimeout : t.contact.errors.submitFailed,
      });
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitForm();
  };

  const resetAfterSuccess = () => {
    setSubmitState({ status: 'idle' });
    setTouched({});
  };

  const copyLabel =
    copyStatus === 'copied'
      ? t.contact.copiedEmail
      : copyStatus === 'error'
        ? t.contact.copyFailed
        : t.contact.copyEmail;

  return (
    <section id="contactme" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8A8B3] sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A8A8B3]">
              {t.contact.directTitle}
            </h3>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#16161A] p-5 transition-colors duration-150 hover:border-[#FD6F00]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
                  <TelegramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                    {t.contact.telegramLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    {PROFILE.telegramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#8A8A96] transition-colors group-hover:text-[#FD6F00]" />
            </a>

            <div className="rounded-2xl border border-white/[0.08] bg-[#16161A] p-5">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                      {t.contact.emailLabel}
                    </p>
                    <p className="mt-0.5 break-all text-base font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#FD6F00]">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-4 border-t border-white/[0.06] pt-3">
                <button
                  type="button"
                  onClick={() => void copy(PROFILE.email)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#0E0E10] px-3.5 text-xs font-medium text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  {copyStatus === 'copied' ? (
                    <CheckIcon className="h-4 w-4 text-[#FD6F00]" />
                  ) : (
                    <CopyIcon className="h-4 w-4" />
                  )}
                  <span aria-live="polite">{copyLabel}</span>
                </button>
              </div>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#16161A] p-5 transition-colors duration-150 hover:border-[#FD6F00]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#8A8A96] transition-colors group-hover:text-[#FD6F00]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#16161A] p-5 transition-colors duration-150 hover:border-[#FD6F00]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                    {t.contact.githubLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#8A8A96] transition-colors group-hover:text-[#FD6F00]" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-[#F5F5F7]">{t.contact.formTitle}</h3>

              {submitState.status === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#FD6F00]/30 bg-[#FD6F00]/10 p-6"
                >
                  <div className="flex items-center gap-3 text-[#FFA35C]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FD6F00]/20">
                      <CheckIcon className="h-5 w-5 text-[#FD6F00]" />
                    </span>
                    <h4 className="text-lg font-semibold text-[#F5F5F7]">
                      {submitState.mode === 'endpoint'
                        ? t.contact.successEndpointTitle
                        : t.contact.successMailtoTitle}
                    </h4>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4DC]">
                    {submitState.mode === 'endpoint'
                      ? t.contact.successEndpointBody
                      : t.contact.successMailtoBody}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={resetAfterSuccess}
                      className="min-h-11 cursor-pointer rounded-xl bg-[#FD6F00] px-5 text-sm font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#FF8524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                    >
                      {t.contact.sendAnother}
                    </button>
                    <a
                      href={PROFILE.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-[#0E0E10] px-5 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{t.contact.fallbackTelegram}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#E4E4EA]"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t.contact.namePlaceholder}
                        value={name}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(visibleErrors.name)}
                        aria-describedby={visibleErrors.name ? 'contact-name-error' : undefined}
                        onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                        onChange={(e) => setName(e.target.value)}
                        className={`mt-2 block min-h-12 w-full rounded-xl border bg-[#0E0E10] px-4 text-sm text-[#F5F5F7] placeholder:text-[#787886] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] disabled:cursor-not-allowed disabled:opacity-60 ${
                          visibleErrors.name ? 'border-red-500/80' : 'border-white/10 hover:border-white/20'
                        }`}
                      />
                      {visibleErrors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                          {visibleErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#E4E4EA]"
                      >
                        {t.contact.emailInputLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={t.contact.emailPlaceholder}
                        value={email}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(visibleErrors.email)}
                        aria-describedby={visibleErrors.email ? 'contact-email-error' : undefined}
                        onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`mt-2 block min-h-12 w-full rounded-xl border bg-[#0E0E10] px-4 text-sm text-[#F5F5F7] placeholder:text-[#787886] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] disabled:cursor-not-allowed disabled:opacity-60 ${
                          visibleErrors.email ? 'border-red-500/80' : 'border-white/10 hover:border-white/20'
                        }`}
                      />
                      {visibleErrors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                          {visibleErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#E4E4EA]"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder={t.contact.messagePlaceholder}
                      value={message}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(visibleErrors.message)}
                      aria-describedby={visibleErrors.message ? 'contact-message-error' : undefined}
                      onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                      onChange={(e) => onMessageChange(e.target.value)}
                      className={`mt-2 block w-full resize-y rounded-xl border bg-[#0E0E10] p-4 text-sm leading-relaxed text-[#F5F5F7] placeholder:text-[#787886] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] disabled:cursor-not-allowed disabled:opacity-60 ${
                        visibleErrors.message ? 'border-red-500/80' : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {visibleErrors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                        {visibleErrors.message}
                      </p>
                    )}
                  </div>

                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <p>{submitState.message}</p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => void submitForm()}
                          className="min-h-9 cursor-pointer rounded-lg bg-red-500/20 px-3 text-xs font-semibold text-red-100 hover:bg-red-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                        >
                          {t.contact.retry}
                        </button>
                        <a
                          href={buildMailtoHref(values)}
                          className="inline-flex min-h-9 items-center rounded-lg border border-white/15 bg-[#0E0E10] px-3 text-xs font-medium text-[#F5F5F7] hover:border-[#FD6F00]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                        >
                          {t.contact.fallbackMailto}
                        </a>
                        <a
                          href={PROFILE.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center rounded-lg border border-white/15 bg-[#0E0E10] px-3 text-xs font-medium text-[#F5F5F7] hover:border-[#FD6F00]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                        >
                          {t.contact.fallbackTelegram}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FD6F00] px-6 text-base font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#FF8524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#16161A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting && (
                        <span
                          aria-hidden="true"
                          className="h-4 w-4 animate-spin rounded-full border-2 border-[#0E0E10]/30 border-t-[#0E0E10]"
                        />
                      )}
                      <span>{isSubmitting ? t.contact.submitting : t.contact.submit}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

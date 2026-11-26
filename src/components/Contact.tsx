import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { useCopyText } from '../hooks/useCopyText';
import type { Dictionary, Locale } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import { fadeUpItem, staggerContainer, TACTILE_BUTTON, VIEWPORT } from '../lib/motion';
import {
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
  | {
      readonly status: 'sent';
      readonly formattedText: string;
      readonly telegramHref: string;
    };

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

function formatTelegramInquiry(values: ContactFormValues, locale: Locale): string {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (locale === 'ru') {
    return [
      'Новая заявка с портфолио ULAR.',
      '',
      `Имя: ${name}`,
      `Email: ${email}`,
      '',
      'Сообщение:',
      message,
    ].join('\n');
  }

  return [
    'New inquiry from ULAR. portfolio',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Message:',
    message,
  ].join('\n');
}

function buildTelegramDmUrl(formattedText: string): string {
  return `${PROFILE.telegramUrl}?text=${encodeURIComponent(formattedText)}`;
}

interface ContactProps {
  readonly message: string;
  readonly onMessageChange: (next: string) => void;
}

export function Contact({ message, onMessageChange }: ContactProps) {
  const { locale, t } = useLocale();
  const { status: copyEmailStatus, copy: copyEmail } = useCopyText();
  const { status: copyRequestStatus, copy: copyRequest } = useCopyText();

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    if (website.trim().length > 0) {
      setSubmitState({
        status: 'sent',
        formattedText: '',
        telegramHref: PROFILE.telegramUrl,
      });
      return;
    }

    const formattedText = formatTelegramInquiry(values, locale);
    const telegramHref = buildTelegramDmUrl(formattedText);

    window.open(telegramHref, '_blank', 'noopener,noreferrer');

    setName('');
    setEmail('');
    onMessageChange('');
    setTouched({});
    setSubmitState({
      status: 'sent',
      formattedText,
      telegramHref,
    });
  };

  const resetAfterSent = () => {
    setSubmitState({ status: 'idle' });
    setTouched({});
  };

  const copyEmailLabel =
    copyEmailStatus === 'copied'
      ? t.contact.copiedEmail
      : copyEmailStatus === 'error'
        ? t.contact.copyFailed
        : t.contact.copyEmail;

  const copyRequestLabel =
    copyRequestStatus === 'copied'
      ? t.contact.copiedRequestText
      : copyRequestStatus === 'error'
        ? t.contact.copyFailed
        : t.contact.copyRequestText;

  return (
    <section id="contactme" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={fadeUpItem}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              {t.contact.title}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:col-span-5 lg:col-start-8">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div variants={fadeUpItem} className="space-y-4 lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7D7D87]">
              {t.contact.directTitle}
            </h3>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors duration-150 hover:border-[#FD6F00]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00]">
                  <TelegramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                    {t.contact.telegramLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    {PROFILE.telegramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#7D7D87] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FD6F00]" />
            </a>

            <div className="rounded-2xl border border-white/10 bg-[#141418] p-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex min-w-0 items-center gap-4 focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00]">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                    {t.contact.emailLabel}
                  </p>
                  <p className="mt-0.5 break-all text-base font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#FD6F00]">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <div className="mt-4 border-t border-white/10 pt-3.5">
                <motion.button
                  type="button"
                  onClick={() => void copyEmail(PROFILE.email)}
                  {...TACTILE_BUTTON}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0D] px-3.5 text-xs font-medium text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  {copyEmailStatus === 'copied' ? (
                    <CheckIcon className="h-4 w-4 text-[#FD6F00]" />
                  ) : (
                    <CopyIcon className="h-4 w-4" />
                  )}
                  <span aria-live="polite">{copyEmailLabel}</span>
                </motion.button>
              </div>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors duration-150 hover:border-[#FD6F00]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#7D7D87] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FD6F00]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors duration-150 hover:border-[#FD6F00]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00]">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                    {t.contact.githubLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#F5F5F7] group-hover:text-[#FD6F00]">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-[#7D7D87] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FD6F00]" />
            </a>
          </motion.div>

          <motion.div variants={fadeUpItem} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#141418] p-7 sm:p-9">
              <h3 className="text-xl font-semibold text-[#F5F5F7]">{t.contact.formTitle}</h3>

              {submitState.status === 'sent' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#FD6F00]/35 bg-[#0B0B0D] p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FD6F00]/15">
                      <CheckIcon className="h-5 w-5 text-[#FD6F00]" />
                    </span>
                    <h4 className="text-lg font-semibold text-[#F5F5F7]">
                      {t.contact.successTelegramTitle}
                    </h4>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {t.contact.successTelegramBody}
                  </p>

                  {submitState.formattedText && (
                    <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#141418] p-4 font-mono text-xs leading-relaxed text-[#D4D4DC]">
                      {submitState.formattedText}
                    </pre>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <motion.a
                      href={submitState.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...TACTILE_BUTTON}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#FD6F00] px-5 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{t.contact.openTelegramAgain}</span>
                    </motion.a>

                    {submitState.formattedText && (
                      <motion.button
                        type="button"
                        onClick={() => void copyRequest(submitState.formattedText)}
                        {...TACTILE_BUTTON}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#141418] px-4 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                      >
                        {copyRequestStatus === 'copied' ? (
                          <CheckIcon className="h-4 w-4 text-[#FD6F00]" />
                        ) : (
                          <CopyIcon className="h-4 w-4" />
                        )}
                        <span aria-live="polite">{copyRequestLabel}</span>
                      </motion.button>
                    )}

                    <motion.button
                      type="button"
                      onClick={resetAfterSent}
                      {...TACTILE_BUTTON}
                      className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-white/10 px-4 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:border-white/25 hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                    >
                      {t.contact.sendAnother}
                    </motion.button>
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
                        aria-invalid={Boolean(visibleErrors.name)}
                        aria-describedby={visibleErrors.name ? 'contact-name-error' : undefined}
                        onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                        onChange={(e) => setName(e.target.value)}
                        className={`mt-2 block min-h-12 w-full rounded-xl border bg-[#0B0B0D] px-4 text-sm text-[#F5F5F7] placeholder:text-[#70707C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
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
                        aria-invalid={Boolean(visibleErrors.email)}
                        aria-describedby={visibleErrors.email ? 'contact-email-error' : undefined}
                        onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`mt-2 block min-h-12 w-full rounded-xl border bg-[#0B0B0D] px-4 text-sm text-[#F5F5F7] placeholder:text-[#70707C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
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
                      aria-invalid={Boolean(visibleErrors.message)}
                      aria-describedby={visibleErrors.message ? 'contact-message-error' : undefined}
                      onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                      onChange={(e) => onMessageChange(e.target.value)}
                      className={`mt-2 block w-full resize-y rounded-xl border bg-[#0B0B0D] p-4 text-sm leading-relaxed text-[#F5F5F7] placeholder:text-[#70707C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                        visibleErrors.message ? 'border-red-500/80' : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {visibleErrors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                        {visibleErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <motion.button
                      type="submit"
                      {...TACTILE_BUTTON}
                      className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FD6F00] px-7 text-base font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418] sm:w-auto"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{t.contact.submit}</span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

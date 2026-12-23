import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please complete your name, email address, and message before sending.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(PROFILE.formSubmitAjaxEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Portfolio Inquiry from ${trimmedName}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setFeedback(
        'Thank you for reaching out. Your message has been sent via FormSubmit to Amaliya Rose.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send directly right now. Please email amaliyarose0@gmail.com directly or verify FormSubmit activation.'
      );
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.07] bg-gradient-to-b from-[#F4F3F9] via-[#F9F4F7] to-[#FAFAFC] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[380px] h-[380px] rounded-full bg-[#F77737]/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="reveal max-w-2xl">
            <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
              Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
              Let&apos;s connect and build something meaningful
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Open to software development internships, collaborative projects, and engineering opportunities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Direct Contact Cards */}
            <div className="reveal lg:col-span-5 portfolio-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">Direct Contact</h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Reach out directly via email or connect on professional and social platforms.
                </p>

                <div className="mt-6 space-y-3">
                  {/* Email with copy button */}
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAFAFC] border border-[#111827]/10">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 min-w-0 flex-1 group"
                    >
                      <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F77737] to-[#E1306C] flex items-center justify-center shrink-0 text-white shadow-sm shadow-[#E1306C]/20">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-mono text-[#6B7280]">Email</span>
                        <span className="block text-sm font-medium text-[#111827] group-hover:text-[#E1306C] transition-colors truncate">
                          {PROFILE.email}
                        </span>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#111827]/12 hover:border-[#E1306C]/40 text-[#4B5563] hover:text-[#111827] transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#10B981]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAFAFC] border border-[#111827]/10 hover:border-[#0A66C2]/40 hover:bg-[#EFF6FF]/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#0A66C2] flex items-center justify-center shrink-0 text-white shadow-sm shadow-[#0A66C2]/20">
                        <LinkedInIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono text-[#6B7280]">
                          LinkedIn
                        </span>
                        <span className="block text-sm font-medium text-[#111827] truncate">
                          linkedin.com/in/amaliyarose
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#6B7280] group-hover:text-[#111827] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  {/* GitHub */}
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAFAFC] border border-[#111827]/10 hover:border-[#111827]/35 hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#111827] flex items-center justify-center shrink-0 text-white shadow-sm">
                        <GitHubIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono text-[#6B7280]">
                          GitHub
                        </span>
                        <span className="block text-sm font-medium text-[#111827] truncate">
                          github.com/amaliya-rose
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#6B7280] group-hover:text-[#111827] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Instagram */}
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAFAFC] border border-[#111827]/10 hover:border-[#E1306C]/40 hover:bg-[#FDF2F8]/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg ig-gradient flex items-center justify-center shrink-0 text-white shadow-sm shadow-[#E1306C]/25">
                        <InstagramIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono text-[#6B7280]">
                          Instagram
                        </span>
                        <span className="block text-sm font-medium text-[#111827] truncate">
                          instagram.com/amaliya8673
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#6B7280] group-hover:text-[#111827] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <p className="mt-6 pt-5 border-t border-[#111827]/[0.08] text-xs font-mono text-[#6B7280]">
                Based in {PROFILE.location}
              </p>
            </div>

            {/* Right Column: FormSubmit Contact Form */}
            <div className="reveal lg:col-span-7 portfolio-card rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#111827]">Send a Message</h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Messages are routed directly to{' '}
                <span className="font-mono text-[#111827] font-medium">{PROFILE.email}</span> via FormSubmit.
              </p>

              <form
                action={PROFILE.formSubmitEndpoint}
                method="POST"
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New message from Amaliya Rose Portfolio"
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-medium text-[#374151] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-[#111827]/12 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#E1306C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-medium text-[#374151] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-[#111827]/12 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#E1306C] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-medium text-[#374151] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an internship, project, or opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-[#111827]/12 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#E1306C] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                      status === 'success'
                        ? 'bg-[#ECFDF5] border-[#10B981]/30 text-[#065F46]'
                        : 'bg-[#FFF1F2] border-[#E11D48]/25 text-[#9F1239]'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white ig-gradient hover:opacity-92 disabled:opacity-60 disabled:cursor-not-allowed rounded-full shadow-lg shadow-[#E1306C]/25 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  {copied && (
                    <span className="text-xs font-mono font-medium text-[#059669]" role="status">
                      Email copied to clipboard
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#111827]/[0.08] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-[#4B5563]">
            © 2026 Amaliya Rose. Built with passion in Tamil Nadu, India.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-mono text-xs font-medium text-[#4B5563] hover:text-[#E1306C] transition-colors whitespace-nowrap"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}

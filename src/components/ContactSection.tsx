import { type FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';
import TiltSurface from './TiltSurface';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setFormError(`Unable to access clipboard. Please copy manually: ${PROFILE.email}`);
    }
  };

  const buildFormattedBody = () => {
    return [
      `Name: ${name.trim()}`,
      `Reply Email: ${senderEmail.trim()}`,
      '',
      message.trim(),
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const emailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const emailBody = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${emailSubject}&body=${emailBody}`;
    setFormNotice(
      'Opening your default email application with the drafted message. You can also copy the message below if needed.'
    );
  };

  const handleCopyDraft = async () => {
    setFormError(null);
    if (!name.trim() || !message.trim()) {
      setFormError('Enter your name and message before copying the draft.');
      return;
    }

    const fullDraft = `To: ${PROFILE.email}\nSubject: ${subject.trim() || `Portfolio Inquiry from ${name.trim()}`}\n\n${buildFormattedBody()}`;
    try {
      await navigator.clipboard.writeText(fullDraft);
      setCopiedDraft(true);
      setFormNotice('Formatted inquiry copied to your clipboard.');
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setFormError('Clipboard access was blocked by the browser.');
    }
  };

  return (
    <section
      id="contact"
      className="no-print bg-[#041d2a]/65 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <ScrollReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#d8eb52]">
                05. Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eaff35] sm:text-4xl">
                Let&apos;s connect and build something useful
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#edf977]">
                Open to software engineering internships, hackathon collaborations, and early-career development opportunities.
              </p>

              <div className="mt-8">
                <TiltSurface
                  maxTilt={5}
                  glareOpacity={0.18}
                  className="rounded-xl border border-white/14 bg-[#041e2b]/92 p-6 shadow-[0_16px_40px_rgba(2,14,22,0.5)] transition-colors duration-200"
                >
                  <p className="text-xs font-medium text-[#cfe04a]">Direct Email</p>
                  <p className="mt-1.5 font-mono text-sm text-[#eaff35] break-all sm:text-base">
                    {PROFILE.email}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#eaff35] px-4 py-2 text-xs font-semibold text-[#031721] shadow-[0_0_18px_rgba(234,255,53,0.28)] transition-all duration-150 hover:bg-[#f4ff7a] hover:shadow-[0_0_26px_rgba(234,255,53,0.45)] active:scale-[0.98] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Email Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Email
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#eaff35]/40 bg-[#031721] px-4 py-2 text-xs font-medium text-[#eaff35] transition-all hover:border-[#eaff35] hover:text-[#f7ff9e] hover:shadow-[0_0_16px_rgba(234,255,53,0.2)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Mail App
                    </a>
                  </div>
                </TiltSurface>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/12 pt-6 text-sm font-medium text-[#e0ef5d]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-all hover:text-[#eaff35] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-all hover:text-[#eaff35] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right Inquiry Composer */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-white/14 bg-[#041e2b]/92 p-7 shadow-[0_20px_50px_rgba(2,14,22,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-200 hover:border-[#eaff35]/40">
              <h3 className="font-display text-xl font-semibold text-[#eaff35]">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#dce968]">
                Compose a structured message to launch in your mail client or copy cleanly to your clipboard.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#eaff35]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#031721] px-3.5 py-2.5 text-sm text-[#eaff35] placeholder:text-[#b2c742] transition-all focus:border-[#eaff35] focus:shadow-[0_0_16px_rgba(234,255,53,0.18)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#eaff35]">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#031721] px-3.5 py-2.5 text-sm text-[#eaff35] placeholder:text-[#b2c742] transition-all focus:border-[#eaff35] focus:shadow-[0_0_16px_rgba(234,255,53,0.18)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#eaff35]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity / Project collaboration"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#031721] px-3.5 py-2.5 text-sm text-[#eaff35] placeholder:text-[#b2c742] transition-all focus:border-[#eaff35] focus:shadow-[0_0_16px_rgba(234,255,53,0.18)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#eaff35]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, project, or collaboration..."
                    className="mt-1.5 w-full resize-y rounded-md border border-white/15 bg-[#031721] px-3.5 py-2.5 text-sm text-[#eaff35] placeholder:text-[#b2c742] transition-all focus:border-[#eaff35] focus:shadow-[0_0_16px_rgba(234,255,53,0.18)] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[#fecaca]">
                    {formError}
                  </p>
                )}

                {formNotice && (
                  <p role="status" className="text-sm font-medium text-[#f4ff99]">
                    {formNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#eaff35] px-5 py-2.5 text-sm font-semibold text-[#031721] shadow-[0_0_20px_rgba(234,255,53,0.28)] transition-all duration-150 hover:bg-[#f4ff7a] hover:shadow-[0_0_32px_rgba(234,255,53,0.48)] active:scale-[0.98] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Draft in Email App
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#eaff35]/40 bg-[#031721] px-5 py-2.5 text-sm font-medium text-[#eaff35] transition-all hover:border-[#eaff35] hover:text-[#f7ff9e] hover:shadow-[0_0_18px_rgba(234,255,53,0.22)] active:scale-[0.98] cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-4 w-4 text-[#eaff35]" />
                        Draft Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Message Draft
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

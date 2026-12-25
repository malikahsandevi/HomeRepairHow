import type { Metadata } from 'next';
import { Mail, TriangleAlert } from 'lucide-react';
import StaticPage, { H2, Placeholder } from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to contact HomeRepairHow about a guide, a correction, or a safety concern.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact"
      intro="Questions, corrections, and safety concerns about a guide are welcome."
    >
      <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5">
        <TriangleAlert size={20} className="mt-0.5 shrink-0 text-amber-700" aria-hidden />
        <p className="m-0 text-sm leading-relaxed text-amber-950">
          <strong>Note:</strong> the contact form is not connected yet, and the email address below
          is a placeholder the site owner still needs to replace. Nothing you type here is sent or
          stored.
        </p>
      </div>

      <H2>Email</H2>
      <p className="flex flex-wrap items-center gap-2">
        <Mail size={17} className="text-brand" aria-hidden />
        <Placeholder>{siteConfig.contactEmail}</Placeholder>
        <span className="text-sm text-muted">(placeholder — owner to replace with a real, monitored address)</span>
      </p>

      <H2>Send a message</H2>
      <form aria-label="Contact form (not yet connected)" className="mt-2 space-y-4">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-ink">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            disabled
            placeholder="Not connected yet"
            className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-ink placeholder:text-muted disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-ink">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            disabled
            placeholder="Not connected yet"
            className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-ink placeholder:text-muted disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-ink">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            disabled
            placeholder="Not connected yet"
            className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-ink placeholder:text-muted disabled:opacity-60"
          />
        </div>
        <button
          type="button"
          disabled
          className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white opacity-50"
        >
          Send message (not connected yet)
        </button>
      </form>

      <H2>Emergencies</H2>
      <p>
        This site cannot help in an emergency. If you smell gas, see sparks or fire, or have a
        burst pipe flooding your home, leave the area if needed and call your local emergency
        number (911 in the US) or a licensed professional right away.
      </p>
    </StaticPage>
  );
}

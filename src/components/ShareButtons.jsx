import { FacebookIcon, WhatsAppIcon } from './icons';

function ShareButtons({ onCopy, whatsappHref, facebookHref, copied }) {
  return (
    <section className="space-y-4 rounded-[2rem] bg-white p-5 shadow-soft sm:p-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-400">Share Actions</p>
        <h2 className="mt-2 text-xl font-semibold text-stone-950">Send it live</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={facebookHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <FacebookIcon />
          Facebook
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-full border border-stone-300 bg-stone-50 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
      </div>
    </section>
  );
}

export default ShareButtons;

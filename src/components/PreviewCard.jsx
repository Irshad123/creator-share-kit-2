function PreviewCard({ thumbnail, hook, caption, hashtags, link }) {
  return (
    <section className="space-y-4 rounded-[2rem] bg-white p-5 shadow-soft sm:p-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-400">Share Preview</p>
        <h2 className="mt-2 text-xl font-semibold text-stone-950">Mobile-style card</h2>
      </div>

      <div className="mx-auto max-w-sm overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-lg">
        <img src={thumbnail} alt="Share preview thumbnail" className="h-52 w-full object-cover" />
        <div className="space-y-3 p-4">
          <p className="text-lg font-semibold leading-snug text-stone-950">{hook}</p>
          <p className="text-sm leading-6 text-stone-600">{caption}</p>
          <p className="text-xs leading-5 text-stone-400">{hashtags}</p>
          <div className="rounded-2xl bg-stone-50 p-3">
            <p className="truncate text-xs text-stone-400">{link}</p>
            <button
              type="button"
              className="mt-3 w-full rounded-full bg-black px-4 py-3 text-sm font-semibold text-white"
            >
              Listen Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PreviewCard;

function ShareKit({ episodes, selectedEpisodeId, onEpisodeChange, hook, caption, hashtags, onHookChange, onCaptionChange, thumbnail }) {
  return (
    <section className="space-y-5 rounded-[2rem] bg-white p-5 shadow-soft sm:p-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-400">Share Kit</p>
        <h2 className="mt-2 text-xl font-semibold text-stone-950">Build your share copy</h2>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-700" htmlFor="episode-select">
          Episode
        </label>
        <select
          id="episode-select"
          value={selectedEpisodeId}
          onChange={(event) => onEpisodeChange(event.target.value)}
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-stone-400"
        >
          {episodes.map((episode) => (
            <option key={episode.id} value={episode.id}>
              {episode.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-700" htmlFor="hook">
          Hook
        </label>
        <textarea
          id="hook"
          value={hook}
          onChange={(event) => onHookChange(event.target.value)}
          rows={3}
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-stone-400"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-700" htmlFor="caption">
          Caption
        </label>
        <textarea
          id="caption"
          value={caption}
          onChange={(event) => onCaptionChange(event.target.value)}
          rows={4}
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-stone-400"
        />
      </div>

      <div className="rounded-[1.75rem] border border-stone-200 bg-stone-50 p-4">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-stone-400">Hashtags</p>
        <p className="mt-2 text-sm text-stone-500">{hashtags}</p>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-stone-50">
        <img src={thumbnail} alt="Story thumbnail preview" className="h-48 w-full object-cover" />
      </div>
    </section>
  );
}

export default ShareKit;

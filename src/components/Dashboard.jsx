function Dashboard({ story, onPromote }) {
  return (
    <section className="space-y-4 rounded-[2rem] bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-start gap-4">
        <img
          src={story.thumbnail}
          alt={`${story.title} cover`}
          className="h-24 w-24 rounded-3xl object-cover shadow-md sm:h-28 sm:w-28"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-400">Creator Dashboard</p>
          <h1 className="mt-2 text-2xl font-semibold text-stone-950">{story.title}</h1>
          <p className="mt-2 text-sm text-stone-500">{story.listeners}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onPromote}
        className="w-full rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
      >
        Promote 🚀
      </button>
    </section>
  );
}

export default Dashboard;

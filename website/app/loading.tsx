export default function Loading() {
  return (
    <main className="min-h-screen bg-[#07080d] px-6 pt-24 pb-10" role="status" aria-busy="true">
      <span className="sr-only">Завантаження портфоліо / Loading portfolio</span>
      <div aria-hidden="true" className="max-w-6xl mx-auto">
        <div className="fixed top-3 left-4 right-4 mx-auto max-w-6xl h-14 rounded-2xl border border-white/10 bg-[#11141c]/80 flex items-center justify-between px-5">
          <div className="loading-surface h-4 w-28 rounded" />
          <div className="loading-surface h-4 w-48 rounded hidden md:block" />
          <div className="loading-surface h-7 w-12 rounded-lg" />
        </div>
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-4 mb-8">
          <div className="loading-surface h-4 w-56 rounded" />
          <div className="loading-surface h-12 md:h-16 w-4/5 rounded-lg" />
          <div className="loading-surface h-12 md:h-16 w-3/5 rounded-lg" />
          <div className="loading-surface h-5 w-full rounded mt-1" />
          <div className="loading-surface h-5 w-2/3 rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="pt-12">
              <div className="loading-folder loading-surface relative aspect-[340/272] rounded-[22px] border border-white/10">
                <div className="absolute bottom-12 left-7 right-7 h-5 rounded bg-white/[0.06]" />
                <div className="absolute bottom-7 left-7 w-1/2 h-3 rounded bg-white/[0.04]" />
              </div>
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-10 pt-16">
          <div className="space-y-4">
            <div className="loading-surface h-9 w-2/3 rounded mb-6" />
            {[0, 1, 2, 3].map((line) => <div key={line} className="loading-surface h-4 rounded" style={{ width: line === 3 ? "75%" : "100%" }} />)}
          </div>
          <div className="loading-surface h-48 rounded-2xl" />
        </div>
      </div>
    </main>
  );
}

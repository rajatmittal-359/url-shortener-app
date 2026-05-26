export default function UrlForm({
  originalUrl,
  setOriginalUrl,
  onSubmit,
  isLoading,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Original URL
        </label>
        <input
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          placeholder="https://example.com/your-page"
          type="url"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100"
          disabled={isLoading}
        />
        {error ? (
          <p className="mt-2 text-sm text-red-600" aria-live="polite">
            {error}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
      >
        {isLoading ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-white" />
            Shortening...
          </>
        ) : (
          "Shorten URL"
        )}
      </button>
    </form>
  );
}

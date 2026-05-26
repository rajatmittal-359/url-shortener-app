export default function ShortUrlResult({ shortUrl, shortCode, onCopy, copiedUrl }) {
  if (!shortUrl) return null;

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/30">
      <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
        Your short URL
      </h2>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          value={shortUrl}
          readOnly
          className="w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={() => onCopy(shortUrl)}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {copiedUrl === shortUrl ? "Copied!" : "Copy"}
        </button>
      </div>

      {shortCode ? (
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
          Short code: <span className="font-mono">{shortCode}</span>
        </p>
      ) : null}
    </section>
  );
}

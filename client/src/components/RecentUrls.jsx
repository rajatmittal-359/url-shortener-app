function truncateText(text, maxLen) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen - 3) + "...";
}

export default function RecentUrls({ recent, onCopy, copiedUrl, onClear }) {
  return (
    <section className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Recent URLs
        </h2>
        {recent.length > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            Clear
          </button>
        ) : null}
      </div>

      {recent.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
          No recent URLs yet. Shorten something to see it here.
        </p>
      ) : (
        <ul className="space-y-2">
          {recent.map((item) => (
            <li
              key={item.shortCode}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/30"
            >
              <div className="text-sm text-slate-700 dark:text-slate-200">
                <span className="font-medium">Original:</span>{" "}
                {truncateText(item.originalUrl, 60)}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={item.shortUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-900 underline dark:text-slate-100"
                >
                  {truncateText(item.shortUrl, 50)}
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(item.shortUrl)}
                  className="shrink-0 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  {copiedUrl === item.shortUrl ? "Copied!" : "Copy"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

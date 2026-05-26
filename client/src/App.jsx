import { useEffect, useState } from "react";
import "./App.css";
import UrlForm from "./components/UrlForm";
import ShortUrlResult from "./components/ShortUrlResult";
import RecentUrls from "./components/RecentUrls";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const RECENT_KEY = "recentShortUrls_v1";
const RECENT_LIMIT = 5;

function safeJsonParse(value, fallback) {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

async function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for older browsers.
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;
  });

  const [originalUrl, setOriginalUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [shortUrl, setShortUrl] = useState("");
  const [shortCode, setShortCode] = useState("");

  const [recent, setRecent] = useState([]);
  const [copiedUrl, setCopiedUrl] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(RECENT_KEY);
    const parsed = safeJsonParse(stored, []);
    if (Array.isArray(parsed)) setRecent(parsed);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;

    const onChange = () => setIsDark(mq.matches);
    onChange();

    // Safari support
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);

    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  const persistRecent = (items) => {
    localStorage.setItem(RECENT_KEY, JSON.stringify(items));
  };

  const addToRecent = (item) => {
    setRecent((prev) => {
      const next = [item, ...prev.filter((x) => x.shortCode !== item.shortCode)].slice(0, RECENT_LIMIT);
      persistRecent(next);
      return next;
    });
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    setError("");
    setShortUrl("");
    setShortCode("");
    setCopiedUrl("");

    const trimmed = originalUrl.trim();
    if (!trimmed) {
      setError("Please enter a URL.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ originalUrl: trimmed }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const msg = data?.error || `Request failed with status ${res.status}`;
        throw new Error(msg);
      }

      setShortUrl(data.shortUrl || "");
      setShortCode(data.data?.short_code || "");

      if (data?.data?.original_url && data?.shortUrl) {
        addToRecent({
          shortCode: data.data.short_code,
          shortUrl: data.shortUrl,
          originalUrl: data.data.original_url,
        });
      }

      setOriginalUrl("");
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const onCopy = async (textToCopy) => {
    if (!textToCopy) return;
    try {
      await copyToClipboard(textToCopy);
      setCopiedUrl(textToCopy);
      setTimeout(() => setCopiedUrl(""), 1500);
    } catch {
      setError("Copy failed. Please copy manually.");
    }
  };

  return (
    <div className={isDark ? "dark min-h-screen bg-slate-900" : "min-h-screen bg-slate-50"}>
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-xl">
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-800/50">
            <header className="mb-5">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Mini URL Shortener
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Paste a link, get a short URL, and track clicks.
              </p>
            </header>

            <UrlForm
              originalUrl={originalUrl}
              setOriginalUrl={setOriginalUrl}
              onSubmit={handleShorten}
              isLoading={isLoading}
              error={error}
            />

            <ShortUrlResult
              shortUrl={shortUrl}
              shortCode={shortCode}
              onCopy={onCopy}
              copiedUrl={copiedUrl}
            />

            <RecentUrls
              recent={recent}
              onCopy={onCopy}
              copiedUrl={copiedUrl}
              onClear={() => {
                persistRecent([]);
                setRecent([]);
              }}
            />

            <footer className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              Tip: set <span className="font-mono">VITE_API_BASE_URL</span> to your backend URL.
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

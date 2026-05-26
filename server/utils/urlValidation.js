const DEFAULT_SHORT_CODE_LENGTH = 6;

function isValidShortCode(value, shortCodeLength = DEFAULT_SHORT_CODE_LENGTH) {
  // nanoid() with default alphabet is mostly [a-zA-Z0-9_-], keep it simple and strict.
  return (
    typeof value === "string" &&
    new RegExp(`^[a-zA-Z0-9_-]{${shortCodeLength}}$`).test(value)
  );
}

function validateOriginalUrl(input) {
  if (typeof input !== "string") return { error: "URL is required" };
  const trimmed = input.trim();
  if (!trimmed) return { error: "URL is required" };

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { error: "Invalid URL format" };
  }

  // Keep it beginner-friendly: only allow http/https links.
  if (!["http:", "https:"].includes(parsed.protocol)) {
    return { error: "URL must start with http:// or https://" };
  }

  return { originalUrl: trimmed };
}

module.exports = {
  DEFAULT_SHORT_CODE_LENGTH,
  isValidShortCode,
  validateOriginalUrl,
};

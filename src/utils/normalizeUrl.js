export function normalizeUrl(rawInput) {
  let trimmed = rawInput.trim();
  if (!trimmed) return null;

  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = "https://" + trimmed;
  }

  try {
    const parsed = new URL(trimmed);

    if (parsed.hostname.includes("youtube.com") && parsed.searchParams.get("v")) {
      const videoId = parsed.searchParams.get("v");
      return {
        title: "YouTube",
        url: `https://www.youtube.com/embed/${videoId}`,
      };
    }

    if (parsed.hostname === "youtu.be" && parsed.pathname.length > 1) {
      const videoId = parsed.pathname.slice(1);
      return {
        title: "YouTube",
        url: `https://www.youtube.com/embed/${videoId}`,
      };
    }

    const cleanTitle = parsed.hostname.replace(/^www\./, "");
    return {
      title: cleanTitle,
      url: parsed.href,
    };
  } catch {
    return null;
  }
}

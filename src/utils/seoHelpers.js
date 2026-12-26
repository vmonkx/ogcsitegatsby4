const HTML_ENTITIES = {
  "&nbsp;": " ",
  "&mdash;": "—",
  "&ndash;": "–",
  "&laquo;": "«",
  "&raquo;": "»",
  "&quot;": '"',
  "&apos;": "'",
  "&#39;": "'",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
};

const ABBREVIATION_RE =
  /(?:^|[\s(])(?:г|ул|д|кв|пом|стр|корп|р|руб|тыс|млн|см|мм|мин|сек|др|пр|т\.д|т\.п|им|проф|акад)\.$/i;

const TRAILING_STOPWORD_RE =
  /\s+(?:в|во|и|с|со|к|ко|о|об|у|а|на|по|из|от|до|за|не|но|для|при|или|как|что|под|над|без|про|через)$/i;
export const DEFAULT_TITLE = "Клиника доктора Горчаковой - OGC clinic";

export function cleanMetaText(value) {
  if (!value) return "";

  let text = String(value)
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~#>]+/g, " ");

  text = text.replace(
    /&(?:nbsp|mdash|ndash|laquo|raquo|quot|apos|#39|amp|lt|gt);/gi,
    (match) => HTML_ENTITIES[match.toLowerCase()] || " "
  );

  text = text.replace(/&#(\d+);/g, (_, code) => {
    const num = Number(code);
    return Number.isFinite(num) ? String.fromCharCode(num) : " ";
  });

  return text
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([а-яА-ЯёЁa-zA-Z)]),([а-яА-ЯёЁa-zA-Z0-9])/g, "$1, $2")
    .replace(/([а-яА-ЯёЁa-zA-Z])—([а-яА-ЯёЁa-zA-Z])/g, "$1 — $2")
    .trim();
}

export function truncateMetaText(
  value,
  maxLength,
  { preferSentence = false, minSentenceLength = 115 } = {}
) {
  const cleaned = cleanMetaText(value);
  if (!cleaned || cleaned.length <= maxLength) {
    return cleaned;
  }

  if (preferSentence) {
    let lastBoundary = -1;
    for (let i = minSentenceLength - 1; i < maxLength; i += 1) {
      const ch = cleaned[i];
      if (ch !== "." && ch !== "!" && ch !== "?") continue;
      const next = cleaned[i + 1];
      if (next && next !== " ") continue;
      const prefix = cleaned.slice(0, i + 1);
      if (ch === "." && ABBREVIATION_RE.test(prefix)) continue;
      lastBoundary = i;
    }
    if (lastBoundary !== -1) {
      return cleaned.slice(0, lastBoundary + 1).trim();
    }
  }

  const sliced = cleaned.slice(0, Math.max(1, maxLength - 1));
  const lastSpace = sliced.lastIndexOf(" ");
  const cut =
    lastSpace >= Math.floor(maxLength * 0.55)
      ? sliced.slice(0, lastSpace)
      : sliced;
  let trimmed = cut.replace(/[\s,;:\-–—(«"']+$/g, "").trim();
  while (TRAILING_STOPWORD_RE.test(trimmed)) {
    trimmed = trimmed
      .replace(TRAILING_STOPWORD_RE, "")
      .replace(/[\s,;:\-–—(«"']+$/g, "")
      .trim();
  }

  return trimmed ? `${trimmed}…` : cleaned.slice(0, maxLength);
}

export const SHORT_BRAND = "OGC clinic";

export function formatSeoTitle(
  rawTitle,
  {
    defaultTitle = DEFAULT_TITLE,
    shortBrand = SHORT_BRAND,
    maxLength = 68,
  } = {}
) {
  const cleanedDefault = cleanMetaText(defaultTitle) || DEFAULT_TITLE;
  let title = cleanMetaText(rawTitle);

  if (!title) {
    return truncateMetaText(cleanedDefault, maxLength);
  }

  // Strip verbose manual brand suffix when it pushes the title past the SERP limit
  const verboseBrandSuffix =
    /(?:\s*[-–—|]\s*Клиника\s+доктора\s+Горчаковой)?\s*[-–—|]\s*OGC\s*clinic\s*$/i;
  if (title.length > maxLength && verboseBrandSuffix.test(title)) {
    const stripped = title.replace(verboseBrandSuffix, "").trim();
    if (stripped) {
      title = stripped;
    }
  }

  const hasBrand =
    /\bogc\b|клиник[аеиуо]\w*\s+доктора\s+горчаковой/i.test(title);

  if (!hasBrand) {
    const withShortBrand = `${title} — ${shortBrand}`;
    if (withShortBrand.length <= maxLength) {
      return withShortBrand;
    }
  }

  if (title.length <= maxLength) {
    return title;
  }

  return truncateMetaText(title, maxLength);
}

function ensureSentenceEnding(text) {
  if (!text) return "";
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

export function buildMetaDescription({
  primary = "",
  extras = [],
  fallback = "",
  minLength = 135,
  maxLength = 160,
} = {}) {
  let result = cleanMetaText(primary);

  if (result.length < minLength && Array.isArray(extras)) {
    for (const rawExtra of extras) {
      const extra = cleanMetaText(rawExtra);
      if (!extra) continue;

      const probe = extra.slice(0, Math.min(35, extra.length)).toLowerCase();
      if (probe && result.toLowerCase().includes(probe)) {
        continue;
      }

      result = result ? `${ensureSentenceEnding(result)} ${extra}` : extra;

      if (result.length >= minLength) {
        break;
      }
    }
  }

  if (!result && fallback) {
    result = cleanMetaText(fallback);
  }

  if (result.length > maxLength) {
    return truncateMetaText(result, maxLength, {
      preferSentence: true,
      minSentenceLength: Math.min(120, minLength),
    });
  }

  return result;
}

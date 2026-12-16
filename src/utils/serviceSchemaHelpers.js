/**
 * Helpers for extracting clean, Schema.org-valid FAQPage and VideoObject
 * structured data from Strapi service content.
 */

function stripMarkdown(md) {
  if (!md) return "";
  return String(md)
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s*/gm, "")
    .replace(/[*_`~]+/g, "")
    .replace(/^\s*[-+•]\s+/gm, "• ")
    .replace(/\r?\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isQuestion(str) {
  const s = (str || "").trim();
  return s.length >= 8 && s.length <= 180 && s.endsWith("?");
}

const GENERIC_QUESTIONS = new Set([
  "что в результате?",
  "остались вопросы?",
  "как это работает?",
]);

/**
 * Extracts validated Q&A pairs from Strapi service article blocks.
 * Supports:
 * 1) Top-level article.subtitle ending with "?"
 * 2) Markdown headings (## / ### / ####) ending with "?"
 * 3) Markdown blockquotes (> Question?) used in FAQ sections
 */
function extractServiceFaqs(articles = [], serviceName = "") {
  const faqs = [];
  const seen = new Set();

  const pushFaq = (rawQ, rawA) => {
    const q = stripMarkdown(rawQ).replace(/\s+/g, " ").trim();
    const a = stripMarkdown(rawA);
    if (!isQuestion(q) || a.length < 40) return;

    const lower = q.toLowerCase();
    // Skip generic duplicate prompts unless contextualized
    if (lower === "что в результате?" || lower === "остались вопросы?") return;

    const finalQ =
      GENERIC_QUESTIONS.has(lower) && serviceName
        ? `${q.slice(0, -1)} (${serviceName})?`
        : q;

    const key = finalQ.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);

    faqs.push({
      "@type": "Question",
      name: finalQ,
      acceptedAnswer: {
        "@type": "Answer",
        text: a.length > 900 ? `${a.slice(0, 897).replace(/\s+\S*$/, "")}…` : a,
      },
    });
  };

  for (const block of articles || []) {
    const subtitle = (block?.subtitle || "").trim();
    const rawText = block?.text?.data?.text || "";
    if (!rawText.trim()) continue;

    // Pattern A: Markdown sub-headings (## / ### / #### Question?) or blockquotes (> Question?)
    const lines = rawText.split(/\r?\n/);
    const subPairs = [];
    let currentQ = null;
    let currentBuf = [];

    for (const line of lines) {
      const headingMatch = line.match(/^\s*#{2,4}\s+(.+)$/);
      const quoteMatch = line.match(/^\s*>\s+(.+)$/);
      const candidate = headingMatch
        ? stripMarkdown(headingMatch[1])
        : quoteMatch
          ? stripMarkdown(quoteMatch[1])
          : null;

      if (candidate && isQuestion(candidate)) {
        if (currentQ) {
          subPairs.push([currentQ, currentBuf.join("\n")]);
        }
        currentQ = candidate;
        currentBuf = [];
      } else if (currentQ) {
        // Stop collecting if a non-question H2/H3 starts a different section
        if (headingMatch) {
          subPairs.push([currentQ, currentBuf.join("\n")]);
          currentQ = null;
          currentBuf = [];
        } else {
          currentBuf.push(line);
        }
      }
    }
    if (currentQ) {
      subPairs.push([currentQ, currentBuf.join("\n")]);
    }

    if (subPairs.length > 0) {
      for (const [q, a] of subPairs) {
        pushFaq(q, a);
      }
    }

    // Pattern B: Block subtitle itself is a question
    if (isQuestion(subtitle)) {
      pushFaq(subtitle, rawText);
    }
  }

  return faqs;
}

/**
 * Extracts a YouTube 11-character video ID from embed/watch/short URLs.
 */
function extractYouTubeId(url) {
  if (!url) return null;
  const match = String(url).match(
    /(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

/**
 * Builds valid Schema.org VideoObject nodes for YouTube embeds on a service page.
 */
function buildServiceVideoSchemas({
  videos = [],
  serviceName = "",
  serviceDescription = "",
  pageUrl = "",
  siteUrl = "https://www.ogcclinic.ru",
  uploadDate,
}) {
  const genericTitles = new Set([
    "остались вопросы?",
    "посмотрите видео",
    "подробное видео о процедуре",
    "рассказываем о процедуре подробно",
  ]);
  const fallbackDate = uploadDate || "2024-01-15T09:00:00+03:00";

  return (videos || []).reduce((acc, video, idx) => {
    const ytId = extractYouTubeId(video?.url);
    if (!ytId) return acc;

    const rawTitle = (video?.title || "").trim();
    const isGeneric =
      !rawTitle || genericTitles.has(rawTitle.toLowerCase());
    const name = isGeneric
      ? `${serviceName}${rawTitle ? ` — ${rawTitle}` : " — видео о процедуре"}`
      : rawTitle.toLowerCase().includes(serviceName.toLowerCase())
        ? rawTitle
        : `${serviceName}: ${rawTitle}`;

    const description =
      stripMarkdown(video?.description) ||
      stripMarkdown(serviceDescription) ||
      `Видеообзор процедуры «${serviceName}» в клинике OGC clinic (Казань).`;

    acc.push({
      "@type": "VideoObject",
      "@id": `${pageUrl}#video-${idx + 1}`,
      name,
      description,
      thumbnailUrl: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      embedUrl: `https://www.youtube.com/embed/${ytId}`,
      uploadDate: fallbackDate,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    });
    return acc;
  }, []);
}

module.exports = {
  extractServiceFaqs,
  extractYouTubeId,
  buildServiceVideoSchemas,
};

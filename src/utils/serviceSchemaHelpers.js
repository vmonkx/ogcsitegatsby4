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
 * Converts HTML headings (h2-h4) and blockquotes produced by CKEditor into
 * line-delimited Markdown markers so the FAQ extractor handles both HTML and Markdown.
 */
function normalizeHtmlFaqBlocks(raw) {
  return String(raw || "")
    .replace(/<h([2-4])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => {
      return `\n${"#".repeat(Number(level))} ${stripMarkdown(inner)}\n`;
    })
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
      return `\n> ${stripMarkdown(inner)}\n`;
    })
    .replace(/<\/(p|div|li|br)\s*>/gi, "\n");
}

/**
 * Extracts validated Q&A pairs from structured Strapi service FAQ items and
 * falls back to Strapi service article blocks.
 * Supports:
 * 1) Structured Strapi service.faq items ({ question, answer })
 * 2) Top-level article.subtitle ending with "?"
 * 3) Markdown (## / ### / ####) or HTML (<h2> / <h3> / <h4>) headings ending with "?"
 * 4) Markdown (> Question?) or HTML (<blockquote>) blockquotes ending with "?"
 */
function extractServiceFaqs(articles = [], serviceName = "", faqItems = []) {
  const faqs = [];
  const seen = new Set();

  const pushFaq = (
    rawQ,
    rawA,
    { minAnswerLength = 40, requireQuestionMark = true } = {}
  ) => {
    const q = stripMarkdown(rawQ).replace(/\s+/g, " ").trim();
    const a = stripMarkdown(rawA);
    const validQ = requireQuestionMark
      ? isQuestion(q)
      : q.length >= 4 && q.length <= 240;
    if (!validQ || a.length < minAnswerLength) return;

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

  // Prefer explicit structured FAQ entries from Strapi (service.faq)
  for (const item of faqItems || []) {
    if (!item?.question || !item?.answer) continue;
    pushFaq(item.question, item.answer, {
      minAnswerLength: 15,
      requireQuestionMark: false,
    });
  }

  for (const block of articles || []) {
    const subtitle = (block?.subtitle || "").trim();
    const rawText = block?.text?.data?.text || "";
    if (!rawText.trim()) continue;

    // Pattern A: Markdown/HTML sub-headings or blockquotes ending with "?"
    const normalizedText = /<(h[2-4]|blockquote)\b/i.test(rawText)
      ? normalizeHtmlFaqBlocks(rawText)
      : rawText;
    const lines = normalizedText.split(/\r?\n/);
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

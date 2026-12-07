// Vercel Serverless Function
// Uses the username supplied by the visitor. No username or token is hardcoded.

const USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

function attribute(tag, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp(`\\b${escaped}\\s*=\\s*["']([^"']*)["']`, "i"));
  return match ? match[1] : null;
}

function cleanText(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function parseContributionDays(html) {
  // GitHub places the date on each contribution <td>, while its linked
  // <tool-tip for="..."> element contains the exact contribution count.
  const cells = html.match(/<td\b[^>]*data-date=["'][^"']+["'][^>]*>/gi) || [];
  const tooltipCounts = new Map();
  const tooltipPattern = /<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi;
  let tooltip;

  while ((tooltip = tooltipPattern.exec(html)) !== null) {
    const id = attribute(tooltip[1], "for");
    if (!id) continue;

    const text = cleanText(tooltip[2]);
    const countMatch = text.match(/([\d,]+)\s+contributions?/i);
    if (countMatch) {
      tooltipCounts.set(id, Number(countMatch[1].replace(/,/g, "")));
    } else if (/no contributions/i.test(text)) {
      tooltipCounts.set(id, 0);
    }
  }

  const days = [];

  for (const cell of cells) {
    const date = attribute(cell, "data-date");
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;

    const id = attribute(cell, "id");
    const level = Number(attribute(cell, "data-level"));
    const directCount = attribute(cell, "data-count");
    let count = id ? tooltipCounts.get(id) : undefined;

    if (count === undefined && directCount !== null) {
      count = Number(directCount);
    }

    // A level-zero cell is definitively a zero-contribution day.
    if (count === undefined && level === 0) count = 0;

    // Do not invent counts for active cells if GitHub omits their tooltip.
    if (!Number.isFinite(count) || count < 0) continue;

    days.push({ date, count: Math.floor(count) });
  }

  const unique = new Map(days.map((day) => [day.date, day.count]));
  return [...unique.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({ date, count }));
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const login = typeof req.query?.login === "string" ? req.query.login.trim() : "";
  if (!login || !USERNAME_RE.test(login)) {
    return res.status(400).json({ error: "invalid_username" });
  }

  const today = new Date();
  const fromDate = new Date(today);
  fromDate.setFullYear(fromDate.getFullYear() - 1);
  const iso = (date) => date.toISOString().slice(0, 10);

  const url = new URL(`https://github.com/users/${encodeURIComponent(login)}/contributions`);
  url.searchParams.set("from", iso(fromDate));
  url.searchParams.set("to", iso(today));

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "text/html",
        "User-Agent": "GitCanvas-profile-generator"
      },
      redirect: "follow"
    });

    if (response.status === 404) {
      return res.status(404).json({ error: "user_not_found" });
    }
    if (!response.ok) {
      return res.status(502).json({ error: "github_calendar_unavailable" });
    }

    const html = await response.text();
    const days = parseContributionDays(html);

    if (!days.length) {
      return res.status(502).json({ error: "calendar_format_unavailable" });
    }

    return res.status(200).json({ login, days });
  } catch {
    return res.status(502).json({ error: "github_calendar_unavailable" });
  }
}

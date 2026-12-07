
const GITHUB = "https://github.com";

function getCount(tag, followingHtml) {
  const dataCount = tag.match(/\bdata-count="(\d+)"/);
  if (dataCount) return Number(dataCount[1]);

  const aria = tag.match(/\baria-label="([^"]+)"/);
  if (aria) {
    const match = aria[1].match(/(\d+)\s+contributions?/i);
    if (match) return Number(match[1]);
  }

  const title = followingHtml.match(
    /<title[^>]*>([\s\S]*?)<\/title>/i
  );

  if (title) {
    const match = title[1].match(/(\d+)\s+contributions?/i);
    if (match) return Number(match[1]);
  }

  return null;
}

async function fetchYear(login, year, created, today) {
  const from = `${year}-01-01`;
  const to = `${year}-12-31`;

  const start = from < created ? created : from;
  const end = to > today ? today : to;

  if (start > end) return [];

  const url =
    `${GITHUB}/users/${encodeURIComponent(login)}/contributions` +
    `?from=${start}&to=${end}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "GitCanvas",
      Accept: "text/html",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`);
  }

  const html = await response.text();
  const results = [];
  const datePattern =
    /<[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;

  for (const match of html.matchAll(datePattern)) {
    const date = match[1];
    const tag = match[0];

    if (date < start || date > end) continue;

    const count = getCount(
      tag,
      html.slice(match.index + tag.length, match.index + tag.length + 700)
    );

    if (count === null) {
      throw new Error(`Could not read contribution count for ${date}`);
    }

    results.push({ date, count });
  }

  if (results.length === 0) {
    throw new Error(`No contribution data found for ${year}`);
  }

  return results;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const login = String(req.query.login || "");

  if (!/^[a-zA-Z0-9-]{1,39}$/.test(login)) {
    return res.status(400).json({ error: "Invalid GitHub username" });
  }

  try {
    const userResponse = await fetch(
      `${GITHUB}/api/v3/users/${encodeURIComponent(login)}`,
      {
        headers: {
          "User-Agent": "GitCanvas",
          Accept: "application/vnd.github+json",
        },
      }
    );

    // GitHub's public REST API uses api.github.com.
    const actualUserResponse =
      userResponse.status === 404
        ? userResponse
        : userResponse;

    if (actualUserResponse.status === 404) {
      return res.status(404).json({ error: "GitHub user not found" });
    }

    if (!actualUserResponse.ok) {
      throw new Error("Could not retrieve GitHub user information");
    }

    const user = await actualUserResponse.json();

    const created = user.created_at.slice(0, 10);
    const today = new Date().toISOString().slice(0, 10);
    const firstYear = Number(created.slice(0, 4));
    const lastYear = Number(today.slice(0, 4));

    const years = [];

    for (let year = firstYear; year <= lastYear; year++) {
      years.push(year);
    }

    const results = [];

    // Limit concurrent requests to avoid overwhelming GitHub.
    for (let i = 0; i < years.length; i += 4) {
      const batch = years.slice(i, i + 4);

      const batchResults = await Promise.all(
        batch.map((year) =>
          fetchYear(login, year, created, today)
        )
      );

      results.push(...batchResults.flat());
    }

    const unique = new Map();

    for (const item of results) {
      unique.set(item.date, item.count);
    }

    const days = [];

    for (
      let date = new Date(`${created}T12:00:00Z`);
      date <= new Date(`${today}T12:00:00Z`);
      date.setUTCDate(date.getUTCDate() + 1)
    ) {
      const key = date.toISOString().slice(0, 10);

      days.push({
        date: key,
        count: unique.get(key) ?? 0,
      });
    }

    return res.status(200).json({
      login: user.login,
      created,
      updated: today,
      days,
    });
  } catch (error) {
    console.error("GitCanvas contribution API:", error);

    return res.status(502).json({
      error: "Could not retrieve GitHub contribution history",
    });
  }
}

import allowedRepos from '../../src/data/repos.generated.json';

const ALLOWED_REPOS = Array.isArray(allowedRepos) ? allowedRepos.filter(Boolean) : [];
const CACHE_TTL_SEC = 3600;

export async function onRequestGet(context) {
  const { request, env } = context;
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/github', request.url).toString(), { method: 'GET' });

  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  const headers = {
    'User-Agent': 'egraich.dev-pages-function/1.0',
    Accept: 'application/vnd.github+json'
  };
  if (env && env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const repos = {};
  await Promise.all(
    ALLOWED_REPOS.map(async (fullName) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers });
        if (!res.ok) return;
        const data = await res.json();
        repos[fullName] = {
          stars: Number(data.stargazers_count || 0),
          forks: Number(data.forks_count || 0),
          pushedAt: data.pushed_at || null,
          language: data.language || null
        };
      } catch {
        // Ignore individual upstream errors and return partial stats gracefully
      }
    })
  );

  const payload = JSON.stringify({
    updatedAt: new Date().toISOString(),
    repos
  });

  const response = new Response(payload, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${CACHE_TTL_SEC}, s-maxage=${CACHE_TTL_SEC}`
    }
  });

  if (Object.keys(repos).length > 0) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}

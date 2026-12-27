/**
 * Two complete designs on one address (a Cloudflare Pages Function).
 *
 * This deployment holds the new design. The previous one, "classic", is an
 * older deployment of the same Pages project, which Cloudflare keeps. The
 * cookie `alux-design` says which one a visitor sees.
 *
 * Nothing has to be set in Cloudflare. Two variables of the Pages project
 * (Settings > Variables) can overrule what is written here:
 *   CLASSIC_ORIGIN  another old deployment, https://<id>.alux-space.pages.dev.
 *                   Use the one with the id, never alux-space.pages.dev itself:
 *                   that is always the latest.
 *   DEFAULT_DESIGN  `new` (when not set) or `classic`: for visitors who have not chosen.
 */
/** The last deployment of the previous design (commit aac4414). Do not delete it in Cloudflare. */
const CLASSIC_DEPLOYMENT = 'https://32792d1d.alux-space.pages.dev';
const COOKIE = 'alux-design';
const DESIGNS = ['classic', 'new'];
const SWITCH_SCRIPT = '/design-switch.js';

const chosenBy = (request) => {
  const match = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)alux-design=([a-z]+)/);
  return match && DESIGNS.includes(match[1]) ? match[1] : null;
};

const isWorldScript = (url) => /^\/_next\/static\/chunks\/[^/]+\.js$/.test(url.pathname);
const isPage = (response) => (response.headers.get('Content-Type') || '').includes('text/html');

async function fromClassic(request, url, origin) {
  const headers = new Headers(request.headers);
  headers.delete('Cookie');
  // Pages and scripts are amended, so an answer of "not changed" would be about another file.
  headers.delete('If-None-Match');
  headers.delete('If-Modified-Since');
  const response = await fetch(origin + url.pathname + url.search, {
    method: request.method,
    headers,
    redirect: 'manual',
  });
  const copy = new Response(response.body, response);
  // Cloudflare keeps old deployments out of search engines; the real address must stay in.
  copy.headers.delete('X-Robots-Tag');
  const location = copy.headers.get('Location');
  if (location) {
    const target = new URL(location, origin);
    if (target.origin === origin) copy.headers.set('Location', target.pathname + target.search + target.hash);
  }
  return copy;
}

/* Hextech was taken out of both designs. The previous one is a finished build, so its world is
   lifted out of the list in its script and out of the table that each page starts with. */
const WORLD_IN_SCRIPT = /\{id:"hextech",.*?(?=\{id:"trisolaris",)/s;
/* The page holds the table twice. The other copy, with escaped quotes, is data whose length React
   counts, so it has to stay as it is. Only the one that runs is changed. */
const WORLD_IN_PAGE = /"hextech":\{"a":.*?(?="trisolaris":)/s;

/** The old pages know nothing of the switch either, so it is added on the way through. */
async function amend(response, isScript) {
  const text = await response.text();
  const headers = new Headers(response.headers);
  // It is no longer the file that these describe.
  for (const name of ['ETag', 'Content-Length', 'Content-Encoding', 'Last-Modified']) headers.delete(name);
  return new Response(
    isScript
      ? text.replace(WORLD_IN_SCRIPT, '')
      : text.replace(WORLD_IN_PAGE, '').replace('</head>', `<script src="${SWITCH_SCRIPT}" defer></script></head>`),
    { status: response.status, headers },
  );
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const origin = new URL(env.CLASSIC_ORIGIN || CLASSIC_DEPLOYMENT).origin;
  const readable = request.method === 'GET' || request.method === 'HEAD';
  if (origin === url.origin || !readable || url.pathname === SWITCH_SCRIPT) return next();

  const fallback = env.DEFAULT_DESIGN === 'classic' ? 'classic' : 'new';
  const chosen = chosenBy(request) || fallback;

  const serve = {
    new: () => next(),
    classic: () => fromClassic(request, url, origin),
  };
  const attempt = async (design) => {
    try {
      return await serve[design]();
    } catch {
      return null;
    }
  };

  let design = chosen;
  let response = await attempt(chosen);
  // Some addresses exist in one design only, and a page left open in one tab
  // may still ask for its own files after a switch in another.
  if (!response || response.status === 404 || response.status >= 500) {
    const other = chosen === 'new' ? 'classic' : 'new';
    const second = await attempt(other);
    if (second && second.status < 400) {
      response = second;
      design = other;
    }
  }
  if (!response) return new Response('Temporarily unavailable', { status: 502 });

  const answer = new Response(response.body, response);
  answer.headers.append('Vary', 'Cookie');
  const amendable = design === 'classic' && request.method === 'GET' && answer.status !== 304;
  if (!isPage(answer)) return amendable && isWorldScript(url) ? amend(answer, true) : answer;
  // Tells the new design that there is another one to switch to. For this visit
  // only: whoever has not chosen follows DEFAULT_DESIGN when it changes.
  if (design === 'new' && !chosenBy(request)) {
    answer.headers.append('Set-Cookie', `${COOKIE}=new; Path=/; SameSite=Lax; Secure`);
  }
  return amendable ? amend(answer, false) : answer;
}

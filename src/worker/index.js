// Worker entry. Static pages are served straight from dist/ by Cloudflare;
// only /api/* reaches this script (see run_worker_first in wrangler.jsonc).
import { handleEstimate } from './estimate.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/estimate' || pathname === '/api/estimate/') {
      if (request.method === 'POST') return handleEstimate(request, env);
      return Response.redirect(new URL('/request-hvac-estimate/', request.url).toString(), 303);
    }
    return env.ASSETS.fetch(request);
  },
};

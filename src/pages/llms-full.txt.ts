import type { APIRoute } from 'astro';
import { buildLlmsFullTxt } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(buildLlmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });

import type { APIRoute } from 'astro';
import { buildHomeMd } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(buildHomeMd('en'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });

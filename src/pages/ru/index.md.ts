import type { APIRoute } from 'astro';
import { buildHomeMd } from '../../utils/seo';

export const GET: APIRoute = () =>
  new Response(buildHomeMd('ru'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });

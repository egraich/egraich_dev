import type { APIRoute } from 'astro';
import { buildLinksMd } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(buildLinksMd(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });

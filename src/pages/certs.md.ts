import type { APIRoute } from 'astro';
import { buildCertsMd } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(buildCertsMd(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });

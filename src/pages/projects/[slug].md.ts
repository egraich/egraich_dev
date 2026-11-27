import type { APIRoute, GetStaticPaths } from 'astro';
import { projects } from '../../utils/projects';
import { buildProjectMd } from '../../utils/seo';

export const getStaticPaths: GetStaticPaths = () =>
  projects.map((p) => ({ params: { slug: p.slug } }));

export const GET: APIRoute = ({ params }) =>
  new Response(buildProjectMd(params.slug || ''), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });

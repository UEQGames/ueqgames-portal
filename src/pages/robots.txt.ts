import {home} from '../content/portal';import type {APIRoute} from 'astro';
export const GET:APIRoute=({site})=>new Response(`# Project-specific sitemap. Effective robots.txt lives at the host root.\nUser-agent: *\nAllow: ${home}\nSitemap: ${new URL(home+'sitemap-index.xml',site).href}\n`,{headers:{'Content-Type':'text/plain'}});

import {home} from '../content/portal';import type {APIRoute} from 'astro';
export const GET:APIRoute=({site})=>new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL(home+'sitemap.xml',site).href}</loc></sitemap></sitemapindex>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});

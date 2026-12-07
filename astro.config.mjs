import {defineConfig} from 'astro/config';
import {site,base} from './config/site.mjs';
export default defineConfig({site,base:base||'/',output:'static',trailingSlash:'always',build:{format:'directory'},devToolbar:{enabled:false}});

import data from '../../data/projects.json';
export const projects=[...data].sort((a,b)=>a.order-b.order);
export type Project=typeof projects[number];
export const base=import.meta.env.BASE_URL.replace(/\/$/,'');
export const home=base+'/';
export const asset=(path:string)=>`${base}/assets/${path}`;
export const projectRoute=(p:Project)=>`${base}/projetos/${p.id}/`;
export const category=(p:Project)=>p.category==='detonado'?'Detonado interativo':'Tradução PT-BR';
export const siteTitle='UEQGames — Detonados Interativos & Traduções PT-BR';

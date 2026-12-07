export const site=process.env.SITE_URL || 'https://ueqgames.github.io';
export const base=(process.env.BASE_PATH ?? '/ueqgames-portal').replace(/\/$/,'');
if(new URL(site).pathname!=='/' || !/^https?:$/.test(new URL(site).protocol)) throw new Error('SITE_URL deve ser uma origem HTTP(S).');

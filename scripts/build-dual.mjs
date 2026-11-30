import {readFile,mkdir,writeFile,cp,rm,access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {allRoutes,fullDocument} from '../src/dual/render.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.resolve(root,'dist');
const origin='https://www.garagemj85.com.br';
const prefix='/conceitos/lifestyle-experience/';
const versionedAssets=Object.fromEntries(await Promise.all(['concepts.css','concepts.js'].map(async name=>[name,createHash('sha256').update(await readFile(path.join(root,'public',name))).digest('hex').slice(0,12)])));
if(out!==path.join(root,'dist')||!out.startsWith(root))throw new Error('Unsafe build directory');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
const pages=[];
for(const sourceRoute of allRoutes.filter(route=>route.startsWith(prefix))){
 const route='/'+sourceRoute.slice(prefix.length);
 let html=fullDocument(sourceRoute)
  .replace(/<aside class="comparison"[\s\S]*?<\/aside>/,'')
  .replace('<a href="/conceitos/">Comparar as três propostas</a>','')
  .replaceAll('href="'+prefix,'href="/')
  .replace('href="/concepts.css"','href="/concepts.css?v='+versionedAssets['concepts.css']+'"')
  .replace('src="/concepts.js"','src="/concepts.js?v='+versionedAssets['concepts.js']+'"')
  .replace('<meta name="robots" content="noindex,nofollow">','<meta name="robots" content="index,follow">')
  .replace('</head>','<link rel="canonical" href="'+origin+route+'"><meta property="og:url" content="'+origin+route+'"></head>');
 if(html.includes('/conceitos/')||html.includes('chatgpt.site')||html.includes('127.0.0.1'))throw new Error('Preview reference on '+route);
 if((html.match(/<h1[ >]/g)||[]).length!==1)throw new Error('Invalid heading on '+route);
 const destination=path.join(out,route);
 await mkdir(destination,{recursive:true});
 await writeFile(path.join(destination,'index.html'),html);
 pages.push({route,html});
}
for(const asset of ['concepts.css','concepts.js'])await cp(path.join(root,'public',asset),path.join(out,asset));
await mkdir(path.join(out,'concept-media'),{recursive:true});
const media=new Set(pages.flatMap(({html})=>Array.from(html.matchAll(/(?:src|href)="\/concept-media\/([^"]+)"/g),m=>m[1])));
for(const asset of media)await cp(path.join(root,'public/concept-media',asset),path.join(out,'concept-media',asset));
const known=new Map(pages.map(p=>[p.route,p.html]));
let internalLinks=0;
for(const {route,html} of pages){
 for(const m of html.matchAll(/(?:src|href)="(\/[^"]*|#[^"]+)"/g)){
  const [urlWithQuery,fragment]=m[1].split('#');
  const url=urlWithQuery.split('?')[0];
  if(url.startsWith('/concept-media/')||/^\/concepts\.(css|js)$/.test(url)){await access(path.join(out,url));continue;}
  const target=url||route;
  if(!known.has(target))throw new Error('Broken internal link: '+route+' -> '+m[1]);
  if(fragment&&!known.get(target).includes('id="'+fragment+'"'))throw new Error('Broken fragment: '+m[1]);
  internalLinks++;
 }
}
await writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(({route})=>'<url><loc>'+origin+route+'</loc></url>').join('')+'</urlset>');
await writeFile(path.join(out,'404.html'),'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Página não encontrada | Garagem J85</title><link rel="stylesheet" href="/concepts.css"></head><body><main class="j85-root lifestyle section" style="min-height:100vh;padding:10vw"><h1>Página não encontrada.</h1><p>Volte para conhecer os serviços e aromas da Garagem J85.</p><a href="/" class="button">Voltar ao início</a></main></body></html>');
console.log(JSON.stringify({pages:pages.length,media:media.size,internalLinks,validation:'passed',output:out}));

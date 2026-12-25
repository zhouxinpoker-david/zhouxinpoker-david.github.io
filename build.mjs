import { readFile, writeFile } from 'node:fs/promises';
import { identity as me, categories, stories } from './content.mjs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const gh='https://github.com/'+me.account;
const live='https://'+me.account+'.github.io/';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ghIcon=`<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.5 11.5 0 00-3.63 22.41c.57.1.78-.25.78-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.09 1.77 1.19 1.77 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.17a10.9 10.9 0 015.75 0c2.2-1.48 3.16-1.17 3.16-1.17.63 1.58.23 2.75.12 3.04a4.4 4.4 0 011.18 3.08c0 4.41-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.12c0 .3.21.66.8.55A11.5 11.5 0 0012 .8Z"/></svg>`;
const banner=`<img width="38" height="38" src="assets/seal.svg" alt=""><b>周鑫</b><span lang="en">David Zhou</span>`;
const unique=new Set();
for (const item of stories) {
  if (!/^[a-z][a-z0-9-]+$/.test(item.id)||unique.has(item.id)||!categories[item.section]) throw Error(item.id);
  unique.add(item.id);
  await readFile('assets/'+item.image+'.webp');
}
for (const lang of ['zh','en']) {
 const zh=lang==='zh', pick=(cn,en)=>zh?cn:en;
 const home=pick('index.html','en.html');
 const storyURL=(s,cn=zh)=>s.id+(cn?'':'-en')+'.html';
 const cat=key=>categories[key][zh?0:1];
 const site=pick('周鑫 · David Zhou','David Zhou · 周鑫');
 const introduction=pick('我是周鑫。我做投资研究，写随笔，也做些小工具。','I’m David Zhou. I study businesses, write essays and build small tools.');
 const text=(zhText,enText)=>esc(pick(zhText,enText));
 const label=pick('手记','Essays'), projects=pick('作品','Projects'), about=pick('关于我','About');
 function shell(body,s=null){
  const base=s?home:'';
  const alt=s?storyURL(s,!zh):pick('en.html','index.html');
  const title=s?esc(s[lang].title)+' · '+site:site+' | '+pick('刚日论经，柔日读史','Business, history and small tools');
  const desc=esc(s?s[lang].brief:introduction);
  return `<!doctype html>
<html lang="${pick('zh-CN','en')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="alternate" hreflang="${pick('en','zh-CN')}" href="${alt}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:type" content="${s?'article':'website'}"><link rel="icon" href="assets/seal.svg">
<link rel="stylesheet" href="style.css">
</head><body>
<a href="#main" class="skip">${pick('跳至正文','Skip to content')}</a>
<header class="frame"><a class="brand" href="${home}">${banner}</a>
<nav aria-label="${pick('主导航','Main')}">
<a href="${base}#notes">${label}</a><a href="${base}#projects">${projects}</a><a href="${base}#about">${about}</a>
<a href="${gh}" class="github" aria-label="GitHub">${ghIcon}<span>GitHub</span></a>
<a class="lang" hreflang="${pick('en','zh')}" lang="${pick('en','zh-CN')}" href="${alt}">${pick('EN','中文')}</a></nav></header>
<main id="main">${body}</main>
<footer class="frame"><span>© 周鑫 <i>David Zhou</i></span><div><a href="${gh}">GitHub</a><a href="${me.x}">X</a></div></footer>
</body></html>\n`;
 }
 const cover=`<section class="hero frame">
  <img src="assets/river.webp" width="1903" height="826" alt="${pick('江上帆船驶过远处的集装箱码头','A junk sails past the cranes of a distant port')}" fetchpriority="high">
  <div><h1>${pick('刚日论经<span>，</span><br>柔日读史<span>。</span>','One day, business.<br>Another, history.')}</h1>
  <p>${introduction}</p></div>
 </section>`;
 const filters=['all',...Object.keys(categories)].map((k,i)=>`<button data-filter="${k}" aria-pressed="${!i}">${i?cat(k):pick('全部','All')}</button>`).join('');
 const notes=`<section class="frame" id="notes"><div class="heading"><h2>${pick('案头手记','Essays')}</h2><div class="filters" hidden>${filters}</div></div>
 <div class="stories">${stories.map(s=>`<a class="story" data-section="${s.section}" href="${storyURL(s)}"><figure><img alt="${esc(s[lang].alt)}" width="1900" height="828" src="assets/${s.image}.webp"></figure>
 <div class="label">${cat(s.section)}</div><h3>${esc(s[lang].title)}</h3><p>${esc(s[lang].brief)}</p></a>`).join('')}</div></section><script src="tabs.js" defer></script>`;
 const tools=`<section class="frame projects" id="projects"><div class="heading"><h2>${pick('手边的作品','Projects')}</h2></div>
 <div class="work"><img loading="lazy" alt="${pick('息屿夜色','Still Isle at night')}" src="assets/isle.webp" width="1672" height="941"><div><h3>${pick('息屿 · Still Isle','Still Isle · 息屿')}</h3>
 <p>${pick('一座可以停一会儿的小岛。人能看湖上的灯，AI 也能读一行风景。','A quiet island for people and AI. Watch the light on the lake, or read a single line about it.')}</p><div class="links"><a href="${me.island}">${pick('去岛上看看','Visit the island')}</a><a href="${me.project}">GitHub</a></div></div></div>
 <div class="work mini"><h3>${pick('降价这笔账','The cost of a price cut')}</h3><p>${pick('改改售价、成本和杯数，看看一家小店要多做多少生意才划算。','Change the prices, costs and sales volume to see when a promotion pays off.')}</p><a href="${storyURL(stories.find(s=>s.tool))}#calculator">${pick('自己算一笔','Try the calculator')}</a></div>
 </section>`;
 const bio=`<section class="frame bio" id="about"><h2>${about}</h2><div>
 <p>${pick('我是周鑫，朋友叫我大卫。研究一家企业时，我喜欢先问，上一笔买卖是怎么谈成的？读史时，我常在一个人做决定之前停下来，想想他当时还知道些什么，手里还剩几张牌。','I’m David Zhou. When I study a company, I like to ask how it won its last order. When I read history, I stop just before someone makes a decision. What did they know then? What choices did they still have?')}</p>
 <p>${pick('有些问题，写到纸上就清楚了。另一些，我得把它做出来，自己用一遍。','Writing settles some questions for me. Others need a working model I can try for myself.')}</p>
 </div></section>`;
 await writeFile(home,shell(cover+notes+tools+bio));
 const calc=()=>`<form id="calculator">
 <h2>${pick('换一组数字试试','Try your own numbers')}</h2>
 <p>${pick('假设所有杯子都按活动价出售，其他固定开支不变。金额单位为元。','Assume the offer applies to every cup and other fixed costs stay the same. All prices are in yuan.')}</p>
 <div class="fields">${[
  [pick('平日销量（杯）','Usual cups'),200],[pick('新增销量（杯）','Extra cups'),100],
  [pick('平日单价','Usual price'),6],[pick('活动单价','Offer price'),5],
  [pick('每杯变动成本','Cost per cup'),2],[pick('新增人工等费用','Extra overhead'),120]
 ].map(([name,n],i)=>`<label>${name}<input type="number" min="0" max="1000000" required step="${i<2?1:0.01}" inputmode="${i<2?'numeric':'decimal'}" value="${n}"></label>`).join('')}</div>
 <output aria-live="polite"></output><button type="reset">${pick('恢复示例','Reset example')}</button>
 <noscript>${pick('请打开 JavaScript 来试算。','Enable JavaScript for the calculator.')}</noscript>
 </form><script src="calculator.js" defer></script>`;
 for (const [i,s] of stories.entries()){
  const article=s[lang], next=stories[(i+1)%stories.length];
  const body=`<article class="essay frame"><a class="back" href="${home}#notes">${pick('案头手记','Essays')}</a><span class="sep">/</span><span class="rubric">${cat(s.section)}</span>
  <h1>${esc(article.title)}</h1>
  <img class="illustration" width="1900" height="828" src="assets/${s.image}.webp" alt="${esc(article.alt)}">
  ${article.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('\n')}
  ${article.follow?'<p>'+esc(article.follow)+'</p>':''}
  ${s.source?`<p class="citation"><a href="${s.source}">${esc(article.sourceLabel)}</a></p>`:''}
  ${s.tool?calc():''}
  ${s.id==='a-light'?`<div class="links"><a href="${me.island}">${pick('去息屿','Visit Still Isle')}</a><a href="${me.project}">GitHub</a></div>`:''}
  <a class="next" href="${storyURL(next)}"><small>${pick('下一篇','Next essay')}</small>${esc(next[lang].title)}</a></article>`;
  await writeFile(storyURL(s),shell(body,s).replace(/^[ \t]+$/gm,''));
 }
}
// A profile draft is optional so the site also builds as a standalone repository.
if (process.argv.includes('--profile')) {
 const entry=stories.find(s=>s.tool);
 const md=`# 周鑫 · David Zhou

**刚日论经，柔日读史。**

我研究企业，也读历史。看一家企业，我想知道它上一笔生意是怎么做成的。读一段历史，我常常想，当事人那时还有哪些选择？

I study businesses and read history. How did a company win its last order? What choices did someone have before we knew how the story ended?

## 作品 · Projects

- [息屿 · Still Isle](${me.project}) — 读一段湖边的风景，也可以试试 Python 客户端。[Visit the island](${me.island})
- [降价这笔账 · The cost of a price cut](${live}${entry.id}.html#calculator) — 改改售价和杯数，看看一家小店还能赚多少。[Source](${gh}/${me.account}.github.io/blob/main/calculator.js)

## 案头手记 · Essays

${stories.slice(0,3).map(s=>'- ['+s.zh.title+']('+live+s.id+'.html) · ['+s.en.title+']('+live+s.id+'-en.html)').join('\n')}

[个人官网](${live}) · [Website in English](${live}en.html)
`;
 await writeFile('../'+me.account+'/README.md',md);
}

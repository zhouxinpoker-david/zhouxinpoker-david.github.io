import { readFile, writeFile } from 'node:fs/promises';
import { identity as me, categories, stories, episodes } from './content.mjs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const gh='https://github.com/'+me.account;
const live='https://'+me.account+'.github.io/';
const horizon = {
  zh:'向前看十年，向后看三千年。',
  en:'Ten years ahead, three thousand years back.'
};
const signature = {
  zh:'我是大卫，一个对科技好奇、对历史心怀敬意的投资人。',
  en:'I’m David, an investor with a curiosity about technology and a deep respect for history.'
};
const mainStories=stories.filter(s=>!s.archive);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ghIcon=`<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.5 11.5 0 00-3.63 22.41c.57.1.78-.25.78-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.09 1.77 1.19 1.77 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.17a10.9 10.9 0 015.75 0c2.2-1.48 3.16-1.17 3.16-1.17.63 1.58.23 2.75.12 3.04a4.4 4.4 0 011.18 3.08c0 4.41-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.12c0 .3.21.66.8.55A11.5 11.5 0 0012 .8Z"/></svg>`;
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
 const site=pick('大卫 · David','David');
 const banner=`<img width="38" height="38" src="assets/seal.svg?v=2" alt="">${pick('<b>大卫</b><span lang="en">David</span>','<b lang="en">David</b>')}`;
 const introduction=horizon[lang];
 const label=pick('手记','Essays'), projects=pick('作品','Projects'), about=pick('关于我','About');
 function shell(body,s=null){
  const base=s?home:'';
  const alt=s?storyURL(s,!zh):pick('en.html','index.html');
  const title=s?esc(s[lang].title)+' · '+site:site+' | '+pick('刚日论经，柔日读史','Economics and history');
  const desc=esc(s?s[lang].brief:[signature[lang],introduction].join(zh?'':' '));
  return `<!doctype html>
<html lang="${pick('zh-CN','en')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="alternate" hreflang="${pick('en','zh-CN')}" href="${alt}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:type" content="${s?'article':'website'}"><link rel="icon" href="assets/seal.svg?v=2">
<link rel="stylesheet" href="style.css?v=3">
</head><body>
<a href="#main" class="skip">${pick('跳至正文','Skip to content')}</a>
<header class="frame"><a class="brand" href="${home}">${banner}</a>
<nav aria-label="${pick('主导航','Main')}">
<a href="${base}#notes">${label}</a><a href="${base}#projects">${projects}</a><a href="${base}#about">${about}</a>
<a href="${gh}" class="github" aria-label="GitHub">${ghIcon}<span>GitHub</span></a>
<a class="lang" hreflang="${pick('en','zh')}" lang="${pick('en','zh-CN')}" href="${alt}">${pick('EN','中文')}</a></nav></header>
<main id="main">${body}</main>
<footer class="frame"><span>© David</span><div><a href="${base}#notes">${label}</a><a href="${gh}">GitHub</a></div></footer>
</body></html>\n`;
 }
 const cover=`<section class="hero frame">
  <img src="assets/river.webp" width="1903" height="826" alt="${pick('江上帆船驶过远处的集装箱码头','A junk sails past the cranes of a distant port')}" fetchpriority="high">
  <div><h1>${pick('刚日论经<span>，</span><br>柔日读史<span>。</span>','Economics one day.<br>History the next.')}</h1>
  <p>${introduction}</p></div>
 </section>`;
 const filters=['all',...new Set(mainStories.map(item=>item.section))].map((k,i)=>`<button data-filter="${k}" aria-pressed="${!i}">${i?cat(k):pick('全部','All')}</button>`).join('');
 const notes=`<section class="frame" id="notes"><div class="heading"><h2>${pick('案头手记','Essays')}</h2><div class="filters" hidden>${filters}</div></div>
 <div class="stories pair">${mainStories.map(s=>`<a class="story" data-section="${s.section}" href="${storyURL(s)}"><figure><img alt="${esc(s[lang].alt)}" width="1900" height="828" src="assets/${s.image}.webp"></figure>
 <div class="label">${cat(s.section)}</div><h3>${esc(s[lang].title)}</h3><p>${esc(s[lang].brief)}</p></a>`).join('')}</div></section><script src="tabs.js" defer></script>`;
 const tools=`<section class="frame projects" id="projects" aria-labelledby="work-heading">
 <div class="heading"><h2 id="work-heading">${pick('我的作品','My projects')}</h2></div>
 <div class="museum">
  <a class="painting" href="${me.museum}" aria-label="${pick('打开山河博物志','Open the museum atlas')}"><img loading="lazy" width="1881" height="836" alt="${pick('青铜鼎与卷轴上的山河，水墨插画','A bronze tripod and a river landscape on an open scroll, in ink and colour')}" src="assets/ding.webp"></a>
  <div>
   <div class="label">${pick('中国博物馆探索地图','An atlas of museums in China')}</div>
   <h3><a href="${me.museum}">山河博物志</a></h3>
   <p>${pick('上海博物馆的大克鼎重 201.5 公斤。我倒想请你先往鼎里看。内壁上，克用 290 个字，记下周王给了他什么差事，又赏了他哪些田地。','The Da Ke Ding at Shanghai Museum weighs 201.5 kilograms. I’d like you to look inside. In 290 characters, a man named Ke recorded his appointment by the king of Zhou and the land he received.')}</p>
   <p>${pick('做这张地图，是想让人有两种走法。到了一个地方，找一座馆。惦记一件东西，也可以为它去一座城。','I built this map for two kinds of journeys. Find a museum in the city you’re visiting, or let a single object decide which city to visit next.')}</p>
   <div class="links"><a class="primary" href="${me.museum}">${pick('打开山河博物志','Explore the atlas')} <span aria-hidden="true">↗</span></a><a href="${esc(me.ding)}">${pick('从大克鼎看起','Start with the Da Ke Ding')}</a></div>
  </div>
 </div>
 <div class="minor"><span>${pick('其他作品','More projects')}</span>
  <a href="${me.island}">${pick('息屿 · Still Isle','Still Isle')} ↗</a><a href="${me.archive}">${pick('知行档案','知行档案 · Daily journal')} ↗</a>
  <a href="${storyURL(stories.find(s=>s.tool))}#calculator">${pick('降价这笔账','Price cut calculator')}</a>
 </div>
 </section>`;
 const listen=keys=>`<div class="listening">${keys.map(k=>{const e=episodes[k];return `<a href="${e.url}" rel="noreferrer"><span class="listen-icon" aria-hidden="true">▶</span><span>${esc(e[lang])}<small>${esc(e.cues[zh?0:1])}</small></span></a>`}).join('')}</div>`;
 const recordings=`<section class="frame recordings" id="podcasts"><div class="heading"><h2>${pick('在《投资实战派》','On the podcast · 投资实战派')}</h2><span>${pick('小宇宙','In Mandarin')}</span></div>${listen(['signal','research'])}</section>`;
 const bio=`<section class="frame bio" id="about"><h2>${about}</h2><div>
 <p>${signature[lang]}</p>
 <p>${pick('我喜欢把时间拉长一点。看人工智能，想的是十年以后，算力便宜了，什么会变得更贵？读《史记》，又得把自己放回两千年前，试着忘掉结局，想想当时的人手里还有哪些选择。','I like to give a question time. Looking ten years ahead, I wonder what will grow more expensive as computing gets cheaper. Reading Sima Qian takes me back two thousand years. Then I try to forget how the story ends and ask what choices people still had.')}</p>
 <p>${pick('做投资，最后还得回到今天。一家企业说客户离不开它，我想看看，上一笔合同到期时，客户是怎么续的。','Investing brings me back to today. When a company tells me its customers can’t live without it, I want to know what happened the last time a contract came up for renewal.')}</p>
 </div></section>`;
 await writeFile(home,shell(cover+notes+tools+recordings+bio));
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
 for (const s of stories){
  const article=s[lang], next=mainStories[(mainStories.indexOf(s)+1)%mainStories.length];
  const body=`<article class="essay frame"><a class="back" href="${home}#notes">${pick('案头手记','Essays')}</a><span class="sep">/</span><span class="rubric">${cat(s.section)}</span>
  <h1>${zh&&s.id==='cavalry'?esc(article.title).replace('，','，<br>'):esc(article.title)}</h1>
  <img class="illustration" width="1900" height="828" src="assets/${s.image}.webp" alt="${esc(article.alt)}">
  ${article.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('\n')}
  ${article.follow?'<p>'+esc(article.follow)+'</p>':''}
  ${s.source?`<p class="citation"><a href="${s.source}">${esc(article.sourceLabel)}</a></p>`:''}
  ${s.references?`<aside class="sources"><h2>${pick('文中所引','Sources')}</h2><div>${s.references.map(([href,cn,en])=>`<a href="${esc(href)}">${esc(pick(cn,en))}</a>`).join('')}</div></aside>`:''}
  ${s.listen?`<section class="related"><h2>${pick('在小宇宙收听','Listen in Mandarin')}</h2>${listen(s.listen)}</section>`:''}
  ${s.tool?calc():''}
  ${s.id==='a-light'?`<div class="links"><a href="${me.island}">${pick('去息屿','Visit Still Isle')}</a><a href="${me.project}">GitHub</a></div>`:''}
  <a class="next" href="${storyURL(next)}"><small>${pick('下一篇','Next essay')}</small>${esc(next[lang].title)}</a></article>`;
  await writeFile(storyURL(s),shell(body,s).replace(/^[ \t]+$/gm,''));
 }
}
// A profile draft is optional so the site also builds as a standalone repository.
if (process.argv.includes('--profile')) {
 const md=`# 大卫 · David

**刚日论经，柔日读史。**

${horizon.zh}${signature.zh}

做投资时，我想知道，一个价格能替多少人传话。读史时，我喜欢把书合在彭城之战刚打完的那一页，再猜一猜谁会得天下。

${signature.en}

## 我的作品 · Projects

**[山河博物志](${me.museum})**　中国博物馆探索地图

到了一个地方，找一座馆。惦记一件东西，也可以为它去一座城。试试从上海博物馆的[大克鼎](${me.ding})开始，往鼎里看一看。

[Explore the museum atlas](${me.museum}) · Find a museum by city, or plan a trip around a single object.

其他作品　[息屿 · Still Isle](${me.island}) · [知行档案](${me.archive})

## 案头手记 · Essays

${mainStories.map(s=>'- ['+s.zh.title+']('+live+s.id+'.html) · ['+s.en.title+']('+live+s.id+'-en.html)').join('\n')}

## 投资实战派 · Podcast

${['signal','research'].map(k=>'- ['+episodes[k].zh+']('+episodes[k].url+')').join('\n')}

[个人官网](${live}) · [Website in English](${live}en.html)
`;
 await writeFile('../'+me.account+'/README.md',md);
}

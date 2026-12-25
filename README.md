# 大卫 · David

**刚日论经，柔日读史。** [手记、播客和作品](https://zhouxinpoker-david.github.io/) · [Essays, podcasts and projects](https://zhouxinpoker-david.github.io/en.html)

- [山河博物志](https://museum.zhouhappy.com/) · 中国博物馆探索地图 / A museum atlas of China
- [文章与作品](./content.mjs) / Essays and projects in Chinese and English
- [多卖一百杯](./calculator.js) / A calculator for the economics of a promotion
- [息屿 · Still Isle](https://stillisle.org/) · [知行档案](https://life.bazixiaozu.com/)

## 维护

在 `content.mjs` 里改中英文正文、标题和项目链接，执行 `node build.mjs`，再用 `node check.mjs` 检查链接和试算结果。生成的页面可直接打开，也可以用静态网站服务发布。无需安装依赖。首页和正文均为静态 HTML。文章筛选和算账工具使用浏览器脚本，输入留在本地。

The two languages share a single source. Edit `content.mjs`, then run `node build.mjs` with Node 20 or later. Serve this directory as static files. Open `index.html` for Chinese or `en.html` for English. The site does not collect form data.

插图为本网站创作的 AI 生成图像和息屿项目原有的湖景。文中的数字例子为假设情境。

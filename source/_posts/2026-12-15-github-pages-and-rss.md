---
title: 一键发布到 GitHub Pages 与 RSS / 搜索索引说明
date: 2026-12-15 09:00:00
slug: github-pages-and-rss
category: 指南
tags: [部署, RSS, 静态博客]
summary: 说明如何将 public/ 静态目录通过 GitHub Actions 自动部署到 GitHub Pages，以及如何配置子路径基地址与开放数据接口。
---

## 零配置部署到 GitHub Pages

执行 `init` 初始化的新站点会自动附带 `.github/workflows/deploy-pages.yml`，本仓库也内置了同样的部署模板。每次推送到 `main` 分支后，工作流会自动完成三步：

1. 安装最新言序与 `yanbao` 工具链；
2. 运行 `yanbao run -- generate --clean` 构建纯静态目录 `public/`；
3. 使用官方 `actions/deploy-pages` 将 `public/` 发布至 GitHub Pages。

### 部署在仓库子路径下

如果你的站点地址类似 `https://username.github.io/my-blog/`，只需在 `博客.yj` 中补充两项即可：

```text
据【
  「网址」：「https://username.github.io」，
  「基路径」：「/my-blog」
】
```

全站的导航链接、文章页、分页器、静态样式、搜索索引（`search.json`）以及 `atom.xml` / `sitemap.xml` 都会自动带上 `/my-blog` 前缀，无需手动修改任何模板。

## 静态开放数据与订阅端点

每次构建都会在输出目录同步生成五份标准数据文件：

- `/atom.xml`：标准 Atom 1.0 订阅源，收录最新 20 篇全文，可直接添加到任意 RSS 阅读器；
- `/sitemap.xml`：收录首页、归档、分类、标签与全部文章/独立页的站点地图；
- `/search.json`：供页面 `Ctrl+K` 站内搜索实时检索的精简纯文索引；
- `/api/posts.json`：标准 JSON 文章清单；
- `/api/posts.yj`：言序原生言据格式的文章清单，便于其他言序程序直接消费。

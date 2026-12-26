# 写作、配置与主题定制教程

## 1. 站点配置（`博客.yj`）

站点根目录下的 `博客.yj` 采用规范言据格式（`据【...】` 与 `列【...】`），同时兼容英文别名键：

```yanju
据【
  「站点名」：「言笺志」，
  「副标题」：「纯言序静态博客系统」，
  「说明」：「以 Markdown 与言据写作，一键构建零依赖静态站点。」，
  「网址」：「https://blog.yanxu.dev」，
  「基路径」：「」，
  「作者」：「刘秀」，
  「语言」：「zh-CN」，
  「主题」：「xuan」，
  「每页篇数」：6，
  「导航」：列【
    据【「名称」：「首页」，「路径」：「/」】，
    据【「名称」：「归档」，「路径」：「/archives/」】，
    据【「名称」：「分类」，「路径」：「/categories/」】，
    据【「名称」：「标签」，「路径」：「/tags/」】，
    据【「名称」：「关于」，「路径」：「/about/」】
  】，
  「页脚」：「由言笺（yanxu-webblog 2.0）纯言序静态构建。」
】
```

若要部署在仓库子路径（例如 `https://user.github.io/my-blog/`），将「基路径」设为 `「/my-blog」` 即可，所有站内链接、样式、分页、`search.json`、`atom.xml` 与 `sitemap.xml` 都会自动补齐前缀。

## 2. 写作与双风格前置信息

### 传统 YAML 前置头（`---`）

```markdown
---
title: 我的第一篇文章
date: 2026-12-26 10:30:00
slug: my-first-post
category: 随笔
tags: [言序, 静态博客]
pinned: true
summary: 一句话摘要，将显示在首页列表与 Atom 订阅中。
---

## 正文标题

这里写 Markdown 内容，支持代码块、列表、引用与自动目录。
```

### 原生言据前置头（`+++`）

```markdown
+++
据【
  「标题」：「用言据写文章头」，
  「日期」：「2026-12-26 18:00:00」，
  「别名」：「yanju-post」，
  「分类」：「指南」，
  「标签」：列【「言据」，「言序」】，
  「摘要」：「全程使用中文结构词书写前置信息。」
】
+++

## 开始写作
```

## 3. 草稿箱与独立页面

- **草稿**：使用 `new "草稿标题" --draft` 写入 `source/_drafts/`，或在任意文章头部设置 `draft: true` / `「草稿」：真`。默认 `generate` 不会发布草稿，加上 `--drafts` 即可预览。
- **独立页面**：使用 `new "友链" --slug links --page` 创建 `source/links/index.md`，构建后输出至 `/links/`。

## 4. 开发与切换自定义主题

1. 复制 `themes/xuan/` 为 `themes/my-theme/`；
2. 保留 `templates/` 下的 6 个入口模板（`index.yb.html`、`post.yb.html`、`page.yb.html`、`archives.yb.html`、`taxonomy.yb.html`、`404.yb.html`）；
3. 将静态文件放入 `themes/my-theme/static/`（构建时自动镜像到 `public/static/`）；
4. 修改 `博客.yj` 中 `「主题」：「my-theme」`，执行 `generate --clean` 完成整站换肤。

---
title: 言笺 2.0：用纯言序构建你的静态博客
date: 2026-12-26 10:30:00
slug: welcome-yanjian
category: 发行志
tags: [言序, 静态博客, 言笺]
pinned: true
summary: yanxu-webblog 2.0 正式演进为对标 Hexo 的纯言序静态博客系统：Markdown 写作、双风格前置头、主题切换与全站静态输出。
---

## 为什么做静态博客系统

过去版本的 `yanxu-webblog` 只是一个内置两篇演示文章的动态 Web 示例。随着言序 1.2.1 多文件面向对象能力与官方包仓 `get.yanxu.dev` 正式成型，我们决定把它彻底重写成一套日常可用的**纯言序静态博客生成器——言笺（Yanjian）**。

写完一篇 Markdown，只需一条命令就能输出纯净的 `public/` 静态目录，直接托管到 GitHub Pages、Cloudflare Pages 或任意 Nginx 服务器，零数据库、零线上运行时依赖。

## 常用工作流（中英文双指令）

言笺内置与 Hexo 一致的核心命令，并同时提供短别名与中文指令：

```sh
# 1. 初始化一座全新博客
yanbao run -- init ./my-blog --title "青灯札记"

# 2. 新建一篇 Markdown 文章（默认 YAML 头，可加 --format yj 改用言据头）
yanbao run -- new "冬日写代码笔记" --category "随笔" --tags "言序,日记"

# 3. 构建全站纯静态产物到 public/
yanbao run -- generate --clean

# 4. 启动本地静态预览服务（默认 127.0.0.1:8787）
yanbao run -- server
```

### 草稿箱与预览

尚未完成的文稿可以放在 `source/_drafts/` 目录中（或使用 `new "标题" --draft` 创建）。默认执行 `generate` 时不会公开草稿，加上 `--drafts` 即可在本地或预览环境一并构建审阅。

## 核心内建能力

- **双风格前置信息（Frontmatter）**：同时兼容传统 YAML `---` 与原生言据 `+++` 两种文档头。
- **完整博客编排**：首页自动分页、按年归档卷帙、分类与标签聚合、独立页面、自动目录（TOC）与上下篇导航。
- **开箱即用检索与订阅**：静态构建 `search.json`（支持 `Ctrl+K` 即时全文搜索）、`atom.xml`（Atom 1.0）、`sitemap.xml`，以及 `api/posts.json` 与原生言据 `api/posts.yj`。
- **可切换主题体系**：全部布局与样式收敛在 `themes/<主题名>/`，修改 `博客.yj` 中的 `主题` 字段即可整体换肤。

> 好的写作工具应当退到文字背后：在纸面与墨色之间保持克制，把注意力还给结构清晰的内容。

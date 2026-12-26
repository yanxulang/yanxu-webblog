---
title: 草稿箱手记：下一阶段主题市场与插件构想
date: 2026-12-26 16:00:00
slug: theme-ecosystem-notes
category: 随笔
tags: [草稿, 主题定制]
draft: true
summary: 这是一篇存放在 source/_drafts/ 的草稿文章，默认构建隐藏，传入 --drafts 后才会进入静态输出。
---

## 草稿如何工作

本文存放在 `source/_drafts/`，用于验证草稿隔离机制：

- 普通 `generate` 不会将其写入 `public/`，也不会进入 `search.json` 与 `atom.xml`；
- 传入 `generate --drafts` 或 `server --drafts` 时，页面顶部会自动打上青黛色「草稿」印记便于校对。

---
title: 关于言笺
summary: 言笺（yanxu-webblog 2.0）是一座由纯言序语言编写的静态博客系统，专注克制排版与零运行时交付。
---

## 关于这座站点

**言笺（yanxu-webblog）** 是言序语言官方生态中的静态博客生成器示例与开箱即用脚手架，对标 Hexo 的核心写作与生成体验，但从命令行解析、Markdown 渲染、时间处理、模板引擎到本地预览服务器，**100% 由纯言序代码构建**。

## 技术栈一览

- **编程语言**：言序（Yanxu 1.2.1+）多文件面向对象架构
- **包管理**：`yanbao` 与官方包仓 `get.yanxu.dev`
- **默认主题**：`xuan`（宣纸・朱印），支持宣纸昼色与松烟暗色切换、顶部朱砂阅读进度线、粘性目录与 `Ctrl+K` 本地全文搜索

## 快速体验

如果你正在阅读这份静态示例站，可以直接在仓库根目录运行：

```sh
yanbao run -- new "我的第一篇文章"
yanbao run -- generate --clean
yanbao run -- server
```

欢迎前往 [言序官网](https://yanxu.dev) 与 [言序文档站](https://docs.yanxu.dev) 探索更多官方工具库。

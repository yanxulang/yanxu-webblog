---
title: 纯言序多文件架构：五个官方库如何协作驱动言笺
date: 2026-12-20 14:20:00
slug: pure-yanxu-architecture
category: 架构
tags:
  - 言序
  - 面向对象
  - 官方包仓
summary: 拆解 yanxu-webblog 2.0 的 11 个言序模块，以及它如何通过 get.yanxu.dev 官方包仓串联 yanxu-web、言章、言据、言令与言时。
---

## 零单文件堆积：11 个职责清晰的模块

依托言序 1.2.1 完善后的跨文件类与模块导出机制，言笺不再把路由、数据、渲染全部塞进一个文件，而是按编译流水线清晰拆分：

1. `src/文件工具.yx`：目录递归遍历、静态资源拷贝、别名规范化、URL 编解码与 XML 转义。
2. `src/配置.yx`：强类型 `站点配置` 类，读取 `博客.yj` 并解析站点与主题路径。
3. `src/前置信息.yx`：YAML `---` 与言据 `+++` 双风格 Frontmatter 解析器。
4. `src/内容.yx`：扫描文章、草稿与独立页，生成 HTML、目录（TOC）、字数统计、上下篇串联与归档/分类/标签聚合。
5. `src/数据源.yx`：输出 `atom.xml`、`sitemap.xml`、`search.json`、`api/posts.json` 与 `api/posts.yj`。
6. `src/生成器.yx`：`静态生成器` 类负责分页计算、模板渲染与全量文件落盘。
7. `src/脚手架.yx`：`init` 与 `new` 命令的脚手架引擎。
8. `src/预览服务.yx`：基于 `yanxu-web` 的本地静态服务器，带完整 MIME 映射、自定义 404 与路径穿越拦截。
9. `src/命令行.yx`：基于 `言令` 的中英文双语命令行入口。
10. `src/引擎.yx` 与 `src/主.yx`：库门面重导出与极薄 CLI 入口。

## 五个官方库的真实联动

`言序.toml` 直接从官方包仓 `https://get.yanxu.dev/packages/v1` 声明依赖，并由 `言序.lock` 锁定 SHA-256 校验和：

- **`言章`（yanxu-markdown 1.1.0）**：将 Markdown 渲染为安全 HTML，并提取带锚点的层级目录。
- **`言据`（yanju 1.2.0）**：解析 `博客.yj` 配置与 `+++` 文档头，并序列化 `api/posts.yj`。
- **`言时`（yanxu-datetime 1.1.0）**：严谨解析 ISO / `YYYY-MM-DD HH:mm:ss` / 日期字面量，输出标准 RFC3339 时间戳用于排序与 RSS。
- **`言令`（yanxu-cli 1.1.0）**：承载子命令树、参数类型校验与中英文帮助文档。
- **`yanxu-web`（1.1.0）**：提供 `言标` 静态模板引擎，以及本地静态预览服务器与零端口 `测试客户端`。

### 既可解释运行，也能编译成独立字节码

整座博客系统支持通过 `yanxu 编 . --release -o build/yanjian.yxb` 打包为单个字节码文件，直接执行构建或预览，方便集成进任何 CI 流水线。

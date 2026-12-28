# 言笺（yanxu-webblog 3.0）

[![CI](https://github.com/yanxulang/yanxu-webblog/actions/workflows/ci.yml/badge.svg)](https://github.com/yanxulang/yanxu-webblog/actions/workflows/ci.yml)
[![言序](https://img.shields.io/badge/言序-2.0.0%2B-b83222)](https://yanxu.dev)
[![许可](https://img.shields.io/badge/许可-MIT-1d6859)](LICENSE)

**言笺（`yanxu-webblog`）** 是一套 100% 由纯言序语言编写的独立命令行静态博客系统（`yanjian`），对标 Hexo / Hugo 的完整写作与构建体验：用 Markdown 与言据写作，可编译为单个零外部运行时依赖的独立可执行命令 `yanjian`（内嵌「宣纸・朱印」默认主题），在电脑任意目录一键 `yanjian init`、`yanjian new`、`yanjian generate`、`yanjian server --watch` 热重载预览，并输出纯净的 `public/` 静态目录部署到 GitHub Pages、Cloudflare Pages 或任意 Nginx 服务器。

## 核心特性

- **真正独立可执行的 `yanjian` CLI**：通过 `yanbao install -g` 或 Release 单文件二进制直接全局安装（基于精简 `yanxu-runtime` 宿主约 ~9 MB），脱离仓库源码也可在任意目录通过内嵌 `标准:资源` 提取主题并建站，且通过 `[构建] 最大步数 = 0` 支持千篇级博客与长驻监听服务。
- **实时监听与浏览器热重载（`--watch` / `--监听`）**：`yanjian server --watch` 基于言序原生 `标准:文件.快照` / `标准:文件.检测变更` 自动检测 `source/`、`themes/` 与 `博客.yj` 变更，增量重建并通知本地页面自动刷新（仅在 `localhost`/`127.0.0.1` 生效，生产静态托管零负担）。
- **Hexo 风格中英文双语 CLI**：支持 `init` / `初始化`、`new` / `n` / `写文`、`generate` / `g` / `生成`、`server` / `s` / `预览`、`clean` / `清理`、`list` / `ls` / `列表`。
- **双风格前置信息（Frontmatter）**：在同一博客内自由混用传统 YAML（`---`）与原生言据（`+++` `据【...】`），字段自动支持中英文别名。
- **原生 $O(n \log n)$ 排序与完整静态产物**：
  - 使用言序原生 `按排序` 与 `排序` 完成置顶优先 + 时间倒序 + 别名升序排序
  - 首页自动分页（`/` 与 `/page/N/`）、草稿箱隔离（`source/_drafts/` 与 `--drafts`）
  - 文章详情页（安全 Markdown 渲染、自动提取层级目录 TOC、字数与阅读时间、上下篇导航）
  - 按年归档卷帙（`/archives/`）、分类（`/categories/`）、标签（`/tags/`）、独立页面（`source/<页名>/index.md`）与自定义 `404.html`
  - 开放订阅与索引：`atom.xml`（Atom 1.0）、`sitemap.xml`、`search.json`、`api/posts.json`、`api/posts.yj`
- **内置「宣纸・朱印」主题**：宣纸昼色 / 松烟暗色切换、顶部朱砂阅读进度线、粘性目录、代码块一键复制、`Ctrl+K` 站内即时搜索与 `390px` 移动端适配，零外部 CDN 依赖。

## 安装为全局 `yanjian` 命令

### 方式一：通过 `yanbao install -g` 一键安装（推荐）

```sh
git clone https://github.com/YanXuLang/yanxu-webblog.git
yanbao install -g ./yanxu-webblog --name yanjian
```

默认安装到 `~/.local/bin/yanjian`（Windows 为 `%USERPROFILE%\.local\bin\yanjian.exe`），支持 `--bin-dir` / `YANBAO_BIN_DIR` 自定义目录，卸载只需执行 `yanbao uninstall yanjian`。

### 方式二：直接用 `yanxu` 编译独立二进制

```sh
yanxu compile . --release --standalone -o ~/.local/bin/yanjian
```

## 快速开始（任意空目录即可建站）

```sh
# 1. 在任意目录初始化新博客（自动提取内置 xuan 主题）
yanjian init ~/my-blog --title "青灯札记"
cd ~/my-blog

# 2. 新建一篇文章（默认 YAML 头；加 --format yj 使用言据头；加 --draft 写入草稿箱）
yanjian new "冬夜读源码" --category "随笔" --tags "言序,架构"

# 3. 启动带热重载的本地预览（默认 http://127.0.0.1:8787，保存 Markdown 自动重建刷新）
yanjian server --watch

# 4. 生成全站纯静态产物到 public/（可直接部署 GitHub Pages）
yanjian generate --clean

# 5. 查看当前文章列表或清理产物
yanjian list --drafts
yanjian clean
```

在仓库内直接从源码运行依然可用：`yanxu src/主.yx -- generate --clean` 或 `yanbao run -- server --watch`。

## 目录一览

```text
yanxu-webblog/
├── 言序.toml / 言序.lock            # 官方包仓依赖清单、CLI 权限与最大步数配置
├── 博客.yj                          # 站点言据配置（站名、基路径、主题、分页、导航）
├── source/
│   ├── _posts/*.md                  # 正式文章（支持 YAML --- 与言据 +++ 头）
│   ├── _drafts/*.md                 # 草稿箱（仅 --drafts 时输出）
│   ├── about/index.md               # 独立页面示例 → /about/
│   └── assets/                      # 站点自定义静态资源 → public/assets/
├── themes/
│   └── xuan/                        # 默认「宣纸・朱印」主题（自动内嵌进独立二进制）
├── src/                             # 11 个多文件面向对象核心模块
├── tests/                           # 单元、主题、监听/内置资源与端到端集成测试
└── .github/workflows/
    ├── ci.yml                       # 言序 + yanxu-runtime 独立 CLI 全链路验证
    ├── release.yml                  # 6 平台独立 yanjian 二进制与 SHA-256 发布
    └── deploy-pages.yml             # GitHub Pages 一键发布模板
```

## 常用文档

- [写作与主题定制教程](docs/tutorial.md)
- [多文件模块与引擎架构](docs/project-structure.md)
- [静态部署与预览服务说明](docs/running-and-deployment.md)
- [版本更新记录](CHANGELOG.md)

## 许可证

本项目采用 [MIT License](LICENSE)。

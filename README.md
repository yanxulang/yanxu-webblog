# 言笺（yanxu-webblog 2.0）

[![CI](https://github.com/yanxulang/yanxu-webblog/actions/workflows/ci.yml/badge.svg)](https://github.com/yanxulang/yanxu-webblog/actions/workflows/ci.yml)
[![言序](https://img.shields.io/badge/言序-1.2.1%2B-b83222)](https://yanxu.dev)
[![许可](https://img.shields.io/badge/许可-MIT-1d6859)](LICENSE)

**言笺（`yanxu-webblog`）** 是一套 100% 由纯言序语言编写的静态博客系统，对标 Hexo 的写作与构建工作流：用 Markdown 与言据写作，一条命令输出纯净的 `public/` 静态目录，可直接托管到 GitHub Pages、Cloudflare Pages 或任意 Nginx 服务器，零数据库与线上运行时依赖；同时自带本地静态预览服务器，写完即看。

## 核心特性

- **Hexo 风格中英文双语 CLI**：支持 `init` / `初始化`、`new` / `n` / `写文`、`generate` / `g` / `生成`、`server` / `s` / `预览`、`clean` / `清理`、`list` / `ls` / `列表`。
- **双风格前置信息（Frontmatter）**：在同一博客内自由混用传统 YAML（`---`）与原生言据（`+++` `据【...】`），字段自动支持中英文别名。
- **完整静态博客产物**：
  - 首页自动分页（`/` 与 `/page/N/`）、置顶排序、草稿箱隔离（`source/_drafts/` 与 `--drafts`）
  - 文章详情页（安全 Markdown 渲染、自动提取层级目录 TOC、字数与阅读时间、上下篇导航）
  - 按年归档卷帙（`/archives/`）、分类（`/categories/`）、标签（`/tags/`）、独立页面（`source/<页名>/index.md`）与自定义 `404.html`
  - 开放订阅与索引：`atom.xml`（Atom 1.0）、`sitemap.xml`、`search.json`、`api/posts.json`、`api/posts.yj`
- **可切换主题体系**：默认内置「宣纸・朱印」主题（`themes/xuan/`），支持宣纸昼色 / 松烟暗色切换、顶部朱砂阅读进度线、粘性目录、代码块一键复制、`Ctrl+K` 站内即时搜索与 `390px` 移动端适配，零外部 CDN 依赖。
- **官方包仓驱动**：依赖全部来自 `https://get.yanxu.dev/packages/v1`（`yanxu-web`、`言章`、`言据`、`言令`、`言时`），支持编译为单个 `.yxb` 字节码运行。

## 快速开始

确保已安装言序 `>=1.2.1`（及可选官方包工具 `yanbao`）：

```sh
# 1. 拉取并校验官方包仓锁依赖
yanxu 包 锁 .

# 2. 查看当前文章列表（加 --drafts 包含草稿箱）
yanxu src/主.yx -- list

# 3. 新建一篇文章（默认 YAML 头；加 --format yj 使用言据头；加 --draft 写入草稿箱）
yanxu src/主.yx -- new "冬夜读源码" --category "随笔" --tags "言序,架构"

# 4. 生成全站纯静态产物到 public/
yanxu src/主.yx -- generate --clean

# 5. 启动本地静态预览服务（默认 http://127.0.0.1:8787）
yanxu src/主.yx -- server
```

如果已安装 `yanbao`，可将 `yanxu src/主.yx --` 替换为 `yanbao run --`。

初始化一座独立新博客：

```sh
yanxu src/主.yx -- init ./my-blog --title "青灯札记"
yanxu src/主.yx -- generate --site ./my-blog --clean
yanxu src/主.yx -- server --site ./my-blog --no-build
```

## 目录一览

```text
yanxu-webblog/
├── 言序.toml / 言序.lock            # 官方包仓依赖清单与锁文件
├── 博客.yj                          # 站点言据配置（站名、基路径、主题、分页、导航）
├── source/
│   ├── _posts/*.md                  # 正式文章（支持 YAML --- 与言据 +++ 头）
│   ├── _drafts/*.md                 # 草稿箱（仅 --drafts 时输出）
│   ├── about/index.md               # 独立页面示例 → /about/
│   └── assets/                      # 站点自定义静态资源 → public/assets/
├── themes/
│   └── xuan/                        # 默认「宣纸・朱印」主题（可复制并切换）
├── src/                             # 11 个多文件面向对象核心模块
├── tests/                           # 单元、脚手架/主题切换与端到端集成测试
└── .github/workflows/
    ├── ci.yml                       # 言序 1.2.1 全量测试与构建门禁
    └── deploy-pages.yml             # GitHub Pages 一键发布模板
```

## 常用文档

- [写作与主题定制教程](docs/tutorial.md)
- [多文件模块与引擎架构](docs/project-structure.md)
- [静态部署与预览服务说明](docs/running-and-deployment.md)
- [版本更新记录](CHANGELOG.md)

## 许可证

本项目采用 [MIT License](LICENSE)。

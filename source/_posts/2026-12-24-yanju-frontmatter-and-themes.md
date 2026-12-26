+++
据【
  「标题」：「言据前置头与宣纸主题定制指南」，
  「日期」：「2026-12-24 18:15:00」，
  「别名」：「yanju-frontmatter-and-themes」，
  「分类」：「指南」，
  「标签」：列【「言据」，「主题定制」，「言标」】，
  「摘要」：「除了传统 YAML 头部，言笺原生支持用 +++ 包裹的言据中文前置头，并可通过 themes/ 目录自由开发和切换多套言标主题。」
】
+++

## 为什么同时支持 YAML 与言据

从 Hexo 或 Hugo 迁移旧文章时，绝大多数历史文稿都采用 `---` 包裹的 YAML Frontmatter；而在言序生态下新写中文文章时，用 `+++` 包裹的**言据（Yanju）**格式无需反复切换中英文标点，键名直接写中文，列表与布尔值类型清晰。

```text
+++
据【
  「标题」：「冬夜读源码」，
  「日期」：「2026-12-24 21:00:00」，
  「分类」：「随笔」，
  「标签」：列【「言序」，「架构」】
】
+++
```

两种格式可以在同一座博客里自由混用，解析器会自动把 `title`/`标题`、`tags`/`标签`、`pinned`/`置顶` 等中英字段归并到统一内容模型。

## 主题目录结构

每个主题都位于 `themes/<主题名>/` 下，结构直观明了：

```text
themes/xuan/
├── theme.yj
├── static/
│   ├── theme.css
│   ├── site.js
│   ├── favicon.svg
│   └── grain.svg
└── templates/
    ├── base.yb.html
    ├── index.yb.html
    ├── post.yb.html
    ├── page.yb.html
    ├── archives.yb.html
    ├── taxonomy.yb.html
    └── 404.yb.html
```

### 言标模板继承与安全输出

模板引擎直接复用官方 `yanxu-web` 中的 **言标（Yanbiao）**：

- `{% 承 base.yb.html %}` 与 `{% 块 主体 %}...{% 终块 %}` 组织页面骨架；
- 所有 `{{ 变量 }}` 默认经过 HTML 自动转义，防止 XSS；
- 经由 `言章` 安全渲染的正文通过 `言枢.言标.信任HTML` 显式标记后注入，既保证 Markdown 完整排版，又不绕过安全边界。

### 切换自定义主题

复制 `themes/xuan/` 为 `themes/my-theme/`，按需调整模板与样式，再将 `博客.yj` 中的 `「主题」：「xuan」` 改为 `「主题」：「my-theme」`，重新运行 `generate --clean` 即可完成整站换肤。

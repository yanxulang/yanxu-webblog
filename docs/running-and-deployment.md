# 本地预览、编译与静态部署说明

## 1. 本地静态构建与预览

```sh
# 清空并全量生成静态站点到 public/
yanxu src/主.yx -- generate --clean

# 包含草稿箱一并生成
yanxu src/主.yx -- generate --clean --drafts

# 输出到自定义目录
yanxu src/主.yx -- generate --output /tmp/my-site --clean

# 自动构建并启动本地预览（默认 127.0.0.1:8787）
yanxu src/主.yx -- server

# 跳过重构建，直接预览现有 public/，并指定监听地址
yanxu src/主.yx -- server --no-build --addr 127.0.0.1:4177
```

预览服务器默认启用 `yanxu-web` 安全首部中间件（含 `X-Content-Type-Options: nosniff`、`Referrer-Policy: same-origin` 与严格 CSP `default-src 'self'`），并对百分号编码路径执行严格目录穿越拦截。

## 2. 编译为独立字节码（`.yxb`）

```sh
yanxu 编 . --release -o build/yanjian.yxb
yanxu 行 build/yanjian.yxb -- generate --clean
yanxu 行 build/yanjian.yxb -- server --no-build
```

## 3. 部署到 GitHub Pages

仓库内置 [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml)，执行 `init` 创建的新博客也会自动携带该工作流。只需在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**，推送到 `main`（或手动触发 `workflow_dispatch`）即可自动构建并发布 `public/`。

## 4. 部署到 Cloudflare Pages / Netlify / Nginx

- **Cloudflare Pages / Netlify**：构建命令填写 `yanxu 包 锁 . && yanxu src/主.yx -- generate --clean`，输出目录填写 `public`。
- **Nginx**：将生成的 `public/` 同步至站点根目录，并配置 `error_page 404 /404.html;` 即可享受完整自定义 404 与原生静态缓存性能。

## 5. 命令行速查

| 命令 | 别名 / 中文 | 常用选项 |
| --- | --- | --- |
| `init <目录>` | `初始化` | `--title <名称>` |
| `new <标题>` | `n` / `写文` | `--site` `--slug` `--category` `--tags` `--format yaml\|yj` `--draft` `--page` |
| `generate` | `g` / `生成` | `--site` `--output` `--drafts` `--clean` |
| `server` | `s` / `预览` | `--site` `--addr` `--drafts` `--no-build` `--once` |
| `list` | `ls` / `列表` | `--site` `--drafts` |
| `clean` | `清理` | `--site` `--output` |

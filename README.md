AI工具测评

面向中文用户的AI工具测评与选购指南。覆盖大语言模型、AI绘画、编程辅助、视频生成、AI搜索和办公效率等分类。

## 特性

- 简洁深色调设计，专注内容阅读体验
- 分类浏览与结构化测评
- 纯静态生成，可部署到任何静态托管平台
- 内置 SEO 与 GEO 优化：语义化 HTML、Open Graph、Twitter Card、JSON-LD、站点地图与 robots.txt
- 内容使用 Markdown 管理，易于迁移和版本控制
- 零服务器依赖，未来可无缝迁移到 Vercel、Cloudflare Pages、GitHub Pages 或私有 VPS

## 技术栈

- [Astro](https://astro.build) 7.x — 静态站点生成器
- [Tailwind CSS](https://tailwindcss.com) 3.x — 原子化 CSS
- Markdown + Astro Content Collections — 内容管理
- @astrojs/sitemap — 自动生成站点地图

## 本地开发

```bash
cd ai-tools-review
npm install
npm run dev
```

本地开发服务器默认运行在 http://localhost:4321

## 构建

```bash
npm run build
```

构建产物位于 `dist/` 目录，可直接上传到任何静态托管服务。

## 添加新的测评

1. 在 `src/content/tools/` 目录下创建新的 `.md` 文件
2. 参照现有文件填写 frontmatter 元数据
3. 运行 `npm run build` 验证并查看效果
4. 提交 Git 并推送到远程仓库

## 部署到 Vercel（免费）

1. 将代码推送到 GitHub
2. 在 [Vercel Dashboard](https://vercel.com/dashboard) 选择 Import Git Repository
3. 选择项目，框架预设保持默认或选择 Astro
4. 构建命令保持 `npm run build`，输出目录保持 `dist`
5. 在 Vercel 环境变量中设置 `PUBLIC_SITE_URL` 为你的正式域名，例如 `https://ai.example.com`。如果暂时没有域名，构建会自动使用 Vercel 部署地址。
6. 点击 Deploy，等待自动部署完成

## 迁移到 Cloudflare Pages 或 VPS

由于项目采用纯静态输出，迁移非常简单：

### Cloudflare Pages

1. 在 Cloudflare Pages 中选择 Connect to Git
2. 构建命令：`npm run build`
3. 输出目录：`dist`
4. 完成部署后，Cloudflare 会自动提供 CDN 和 HTTPS

### 私有 VPS / Nginx

1. 在服务器上安装 Node.js 和 npm
2. 克隆仓库并执行 `npm install && npm run build`
3. 将 Nginx 的 root 指向 `dist/` 目录
4. 配置 SSL 和缓存策略
5. 后续更新可通过 CI/CD 或手动拉取构建

示例 Nginx 配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/ai-tools-review/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(?:css|js|png|jpg|jpeg|svg|woff|woff2)$ {
        expires 6M;
        add_header Cache-Control "public, immutable";
    }
}
```

## SEO 与 GEO 优化说明

### 已实现的 SEO 优化

- 每个页面独立的 title、description 和 canonical URL
- 语义化 HTML（article、aside、nav、header、footer、main）
- Open Graph 与 Twitter Card 元标签
- 自动生成 `sitemap-index.xml` 和 `sitemap/0.xml`
- `robots.txt` 允许搜索引擎抓取并指定站点地图
- 响应式设计，适配移动端
- 图片最大宽度限制，避免布局偏移

### 已实现的 GEO 优化

- 结构化 FAQ 数据（FAQPage Schema）
- 测评结构化数据（Review + SoftwareApplication Schema）
- 面包屑导航与 BreadcrumbList Schema
- 清晰的内容摘要、优缺点、适用人群和定价
- 内部链接和分类导航，便于生成式引擎理解站点结构

## 自定义配置

通过环境变量 `PUBLIC_SITE_URL` 配置正式域名，确保 sitemap、canonical 和 hreflang URL 正确。Vercel 会自动提供 `VERCEL_URL` 作为没有自定义域名时的构建回退值。

## 许可证

MIT

README — 快速改造为个人博客指南

目标

把 Firefly 主题改造成自己的博客；本指南列出关键文件、常见改动步骤、开发/构建命令与注意事项，足够让你直接开始修改并本地预览。

概览（技术栈）

- 框架：Astro (v7.x)
- UI：Svelte 组件 + Tailwind CSS
- 语言：TypeScript
- 包管理器：pnpm (packageManager: pnpm@11.x)
- 要求：Node >= 22.23.0

快速开始

1. 安装 Node (>=22) 和 pnpm (>=11)。
2. 在项目根目录执行：
   pnpm install
   pnpm dev
   打开 http://localhost:4321 查看。

常用命令

- pnpm dev        — 本地开发
- pnpm build      — 生产构建（会运行多项 asset 生成脚本）
- pnpm preview    — 本地预览构建结果
- pnpm new-post <filename> — 快速生成文章模板
- pnpm new-d <content> — 生成一条“动态”

关键文件与目录说明（直接去改这些）

- src/config/siteConfig.ts
  - 站点标题、site_url、描述、关键词、主题色 (themeColor.hue)、语言、页面开关，都在这里。
  - 改成你的站点名、URL、开始日期、默认语言。

- src/config/profileConfig.ts
  - 个人信息（名字、头像、社交链接、简介），修改作者资料。

- src/config/navBarConfig.ts
  - 导航栏（Logo、菜单、对齐、是否固定）。如只需改 logo 或标题，优先改这里或 siteConfig.navbar。

- src/config/commentConfig.ts
  - 评论系统配置（是否启用、所用第三方）。配置好后确保不要把密钥提交到公开仓库。

- src/config/footerConfig.ts 或 FooterConfig.html
  - 页脚自定义 HTML / 配置。

- src/content/posts/
  - 文章（Markdown/MDX）放在这里，frontmatter 需包含 title、published、description、tags、category、draft 等。
  - 可使用 pnpm new-post 自动生成模板。

- src/layouts/ 和 src/components/
  - 页面布局与可复用组件。高级定制（更改页面结构、模板）在这些目录做。

- src/styles/
  - 全局样式与 Tailwind 配置（样式覆盖、主题变量）在此处修改。

- public/
  - 静态资源（favicon、logo、外部图片等），直接替换对应路径下文件即可。

常见修改举例

1) 改站名与域名
   编辑 src/config/siteConfig.ts：修改 title、site_url、subtitle、description。

2) 改作者资料与头像
   编辑 src/config/profileConfig.ts，或把头像放到 public 或 src/assets 后引用。

3) 改主题色
   修改 src/config/siteConfig.ts 中 themeColor.hue（0-360）。修改后在浏览器刷新即可见（若用 Tailwind 变量，参看 src/styles）。

4) 添加/编辑文章
   - 使用 pnpm new-post my-post.md 或 手动在 src/content/posts/ 新建 md/mdx 文件，填 frontmatter。

5) 禁用耗时构建项（本地加速）
   build 脚本会运行图片处理、OpenGraph 渲染、pagefind 等。如本地调试速度慢，可临时在 package.json 的 build 中注释或跳过对应脚本（注意：生产部署前应恢复）。

构建/部署注意事项

- CI / 平台：Vercel、Netlify、Cloudflare Pages 均可部署。构建命令 pnpm build，输出目录 dist。
- 若部署在 Cloudflare（wrangler 配置已含），注意 wrangler/token 等敏感配置不要放到公开仓库。
- OpenGraph 图片生成 (generateOgImages) 会显著延长构建时间，调试时可关掉。
- 页面搜索：pagefind，构建时会生成索引（run-pagefind 脚本）。

调试建议

- 修改配置后重启 dev（有些配置在热更新不生效，如 rehype/admonitions 主题）。
- 使用浏览器开 Developer Tools 检查样式、网络资源和控制台错误。
- 若遇 TypeScript 报错：pnpm run type-check 查看详情。

安全与版本控制

- 本地秘密（API token 等）不要提交到仓库。使用环境变量或 CI secret。检查 src/config 中是否有直接写入的 token（如 vndb.apiToken），移除或留空。
- 建议先 Fork 官方仓库并推送到自己的 GitHub，再开始长期改造。

下一步建议（最小改造流程）

1. 修改 src/config/siteConfig.ts（标题/URL/主题色/语言）。
2. 修改 src/config/profileConfig.ts（作者信息）。
3. 替换 public 下 logo / favicon 为你的资源。
4. 新建一篇文章在 src/content/posts/，用 pnpm dev 本地预览。
5. 当一切正常后，pnpm build 本地构建并上传到部署平台。

若需要，接下来可以：
- 我帮你自动替换 siteConfig 与 profileConfig 中的字段（给出新站名、URL、作者名、头像路径）。
- 或者我直接为你创建一篇示例文章并运行本地 dev 来验证。

文档位置

已把本指南保存为： MODIFIY_GUIDE.md （仓库根目录）。

需要我现在替你修改 siteConfig.ts 的哪些字段？（例如站名、URL、作者名、语言、主题色）
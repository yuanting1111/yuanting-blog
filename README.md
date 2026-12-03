# Pramanix.YT · yuanting（渊渟）的个人博客

这是我的个人博客源码。我会在这里记录技术实践、项目折腾和日常兴趣，也分享正在制作与使用的小工具。

博客基于 [Astro](https://astro.build/) 构建，使用 [Firefly](https://github.com/CuteLeaf/Firefly) 主题。Firefly 是基于 [Fuwari](https://github.com/saicaca/fuwari) 开发的 Astro 博客主题。

## 站点内容

- **文章**：记录技术实践、项目与个人笔记。
- **动态**：发布简短近况。
- **相册与书签导航**：整理图片和常用链接。
- **留言**：通过 Giscus 和 GitHub Discussions 提供评论。

## 本地运行

环境要求：Node.js `>=22.23.0`、pnpm `11.22.0`。

```bash
git clone https://github.com/yuanting1111/yuanting-blog.git
cd yuanting-blog
pnpm install
pnpm dev
```

开发服务器默认运行于 <http://localhost:4321>。

常用命令：

| 命令 | 说明 |
| --- | --- |
| `pnpm check` | 检查 Astro 页面与内容 |
| `pnpm type-check` | 运行 TypeScript 类型检查 |
| `pnpm build` | 构建站点至 `dist/` |
| `pnpm preview` | 本地预览构建结果 |
| `pnpm new-post <filename>` | 创建文章 |
| `pnpm new-d <content>` | 创建一条动态 |

## 配置与部署

站点配置位于 `src/config/`，文章使用 `src/content/posts/` 下的 Markdown/MDX 文件。部署时使用 `pnpm install` 安装依赖、`pnpm build` 构建，并将 `dist/` 发布到支持 Astro 静态站点的平台。

留言系统使用 Giscus。当前配置指向本仓库的 GitHub Discussions；相关参数可在 `src/config/commentConfig.ts` 中调整。

## 致谢与许可

感谢 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly) 与 [saicaca/Fuwari](https://github.com/saicaca/fuwari) 项目提供的主题与基础。代码许可及原作者声明见 [`LICENSE`](LICENSE)；第三方图片、字体和其他素材仍遵循各自的版权与许可说明。

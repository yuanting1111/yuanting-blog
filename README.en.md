# Pramanix.YT · yuanting's Personal Blog

This repository contains the source code for my personal blog. I use it to share technical notes, project work, everyday interests, and small tools I build or use.

The site is built with [Astro](https://astro.build/) and uses the [Firefly](https://github.com/CuteLeaf/Firefly) theme, an Astro blog theme based on [Fuwari](https://github.com/saicaca/fuwari).

## What's here

- **Articles** for technical notes, projects, and personal writing.
- **Moments** for short updates.
- **Gallery and bookmarks** for organizing photos and useful links.
- **Comments** powered by Giscus and GitHub Discussions.

## Run locally

Requirements: Node.js `>=22.23.0` and pnpm `11.22.0`.

```bash
git clone https://github.com/yuanting1111/yuanting-blog.git
cd yuanting-blog
pnpm install
pnpm dev
```

The development server is available at <http://localhost:4321> by default.

Useful commands:

| Command | Description |
| --- | --- |
| `pnpm check` | Check Astro pages and content |
| `pnpm type-check` | Run the TypeScript type check |
| `pnpm build` | Build the site into `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm new-post <filename>` | Create an article |
| `pnpm new-d <content>` | Create a moment |

## Configuration and deployment

Site settings are in `src/config/`. Blog posts are Markdown/MDX files under `src/content/posts/`. To deploy, install dependencies with `pnpm install`, run `pnpm build`, and publish the generated `dist/` directory to a platform that supports static Astro sites.

Comments use Giscus and the GitHub Discussions for this repository. Update the integration settings in `src/config/commentConfig.ts`.

## Acknowledgments and licensing

Thanks to [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly) and [saicaca/Fuwari](https://github.com/saicaca/fuwari) for the theme and its foundations. See [`LICENSE`](LICENSE) for the code license and original copyright notices. Third-party images, fonts, and other assets remain subject to their respective licenses and terms.

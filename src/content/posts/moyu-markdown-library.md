---
title: 墨屿 Markdown 文档库：把 Markdown 收纳成自己的知识空间
published: 2026-12-02
description: 介绍我做的墨屿 Markdown 文档库：用 SQLite 保存 Markdown 文档，通过浏览器阅读和管理，并支持本地运行与服务器部署。
image: ./images/moyu-markdown-library.jpg
tags: [Markdown, Python, Flask, SQLite, 开源项目]
category: 项目分享
draft: false
author: yuanting
sourceLink: "https://github.com/yuanting1111/moyu-markdown-library"
slug: moyu-markdown-library
---

平时写下的 Markdown 文档，常常散落在不同文件夹里。想快速浏览、整理或分享时，既要找到文件，又要打开合适的编辑器。于是我做了 **墨屿 Markdown 文档库**：把 Markdown 文档集中存放在一个轻量的网页应用中，在浏览器里阅读和管理。

项目地址：[yuanting1111/moyu-markdown-library](https://github.com/yuanting1111/moyu-markdown-library)

在线体验：[moyu.yuanting1111.top](https://moyu.yuanting1111.top)

## 它是什么

墨屿的定位是一个轻量、近似无服务器架构的 Markdown 文档库。它使用 Python 和 Flask 提供应用接口，以 SQLite 保存文档内容和目录信息；打开网页后，可以浏览文档、搜索目录，也可以在通过管理员验证后进行编辑和整理。

文档路径就是目录结构。例如，`docs/guide/start.md` 会显示在 `docs/guide` 文件夹下。相较于单纯把文件堆在一个目录里，这种方式保留了熟悉的 Markdown 写作习惯，同时让浏览和管理更直观。

## 文档如何保存

项目首次启动时，会读取 `pages.txt` 中列出的 Markdown 文件并导入数据库。完成首次导入后，**SQLite 数据库就是文档的唯一数据源**；后续修改数据库内容不会被示例 Markdown 文件覆盖。

默认数据库位于 `instance/markdown.db`，也可以通过 `DATABASE` 环境变量指定其他 SQLite 文件。部署到容器或服务器时，应把 `instance/` 放在持久化磁盘上，并定期备份数据库；如果数据目录位于临时容器层，容器重建后文档可能丢失。

## 在浏览器中管理文档

墨屿提供了几类常用操作：

- 阅读文档，浏览目录，并通过名称或路径搜索。
- 新建和编辑 Markdown 文档，也可以通过修改路径将文档移动到其他文件夹。
- 导入单个 Markdown 文件或整个文件夹；导入文件夹时会保留相对路径。遇到同路径文档时默认不覆盖，也可以主动选择覆盖。
- 创建、重命名和删除文件夹。删除文件夹会递归删除其中的文档；空文件夹也可以保留。
- 在文档页面查看标题目录；首页 `index.md` 受到删除保护。

单个文档最大为 1 MiB，每次导入请求最大为 32 MiB，适合整理日常笔记、项目文档和小型资料库。

## 管理员验证与安全

阅读文档不需要管理员令牌；写入接口则要求服务器配置 `MDWEB_ADMIN_TOKEN`。没有设置令牌时，文档仍可读，但写入 API 会关闭。

每个部署实例都应生成自己的随机令牌，并通过环境变量交给应用，不要沿用别人的令牌，也不要把真实令牌写进代码或提交到 GitHub。通过 HTTPS 反向代理公开服务时，也应把数据库和令牌按生产环境的方式妥善保管。

在 Windows PowerShell 中，可以这样创建虚拟环境、安装依赖并启动：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

$env:MDWEB_ADMIN_TOKEN = python -c "import secrets; print(secrets.token_urlsafe(32))"
Write-Output $env:MDWEB_ADMIN_TOKEN
python app.py
```

随后访问 <http://localhost:8000>，点击「管理员验证」并输入刚生成的令牌。令牌保存在当前标签页会话中，刷新后需要重新向服务器验证。重新打开终端后，环境变量也需要重新设置；正式部署时，应在服务管理器、容器编排或托管平台的环境配置中设置。

## 部署到自己的服务器

项目可以部署到 Linux 主机，由 Gunicorn 启动 Flask 应用，再通过 Nginx、Caddy 等反向代理提供 HTTPS 访问：

```bash
gunicorn --bind 127.0.0.1:8000 'app:create_app()'
```

部署前先为实例配置独立的 `MDWEB_ADMIN_TOKEN`，并确认 `instance/` 对应持久化存储。也可以在首次导入前替换 `pages.txt` 和示例 Markdown 文件，改用自己的初始文档。

## 技术与适用场景

项目沿用了上游 [markdown-site](https://github.com/sharat87/markdown-site) 的基础，并在保留其 MIT 许可的前提下进行修改。整体由 Flask 应用、SQLite 数据库和浏览器端界面组成；Markdown 原始 HTML 会经过净化，文档中的 JavaScript 示例不会执行。Markdown 渲染、高亮、数学和流程图库通过 CDN 加载，因此首次使用这些功能时仍需要网络连接。

如果你想在自己的电脑或服务器上整理一套轻量文档库，希望继续用 Markdown 编辑，又需要通过网页快速浏览和管理，墨屿可以作为一个简单的起点。

> 项目源码和最新说明请见 [GitHub 仓库](https://github.com/yuanting1111/moyu-markdown-library)。

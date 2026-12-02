# RoboWalker Academy

基于 React、TypeScript 和 Vite 的中文算法入门教学网站。提供首页、章节选择和教程阅读，支持浅色／深色／跟随系统、课内目录、阅读进度、图片放大与网址复制。

## 本地运行

使用 Node.js **22.12 或更新版本**，在当前工作区根目录运行：

```bash
npm install
npm run dev
```

打开终端显示的地址。构建与预览：

```bash
npm run build
npm run preview
```

这是原始 `rw-algorithm-train-2027/` 资料目录外的独立网站工程。第一课 Markdown 已同步到 `src/content/lesson-001.md`，四张截图已同步到 `public/course-assets/lesson-001/`；这些文件随网站保存，日常开发和构建无需原始资料目录，也无需访问外部图片服务。

## 内容维护

修改原始第一课后，同步正文和截图：

```bash
npm run sync:content
```

同步来源是 `rw-algorithm-train-2027/tutorial/Lesson001-Environment_Setup.md` 和同级 `resource/pic1.png` 至 `pic4.png`。命令会覆盖已同步副本；缺少任何源文件时会先报错，不会开始覆盖。原始文件保持不变。阅读时自动移除 PDF 导出配置、编辑器样式导入和 `[TOC]`，保留正文并提取标题目录。

增加课程时：

1. 在 `src/content/` 新增 Markdown，通过 `?raw` 导入，并调用 `prepareLesson` 提取正文和目录；在 `src/content/lessons.ts` 的 `lessons` 清单新增课程记录，数组顺序就是章节展示顺序，`id` 决定 `/lessons/:lessonId` 地址。
2. 将截图放入 `public/course-assets/<课程 id>/`，在同文件的 `lessonImages` 中添加 Markdown 图片地址与实际图片、替代文本的映射；实际地址使用 `import.meta.env.BASE_URL` 前缀，填写图片原始 `width`、`height` 可以避免加载时的排版跳动。
3. 各课共用图片解析器，新增图片的 Markdown 地址应使用唯一键（例如 `lesson-002/pic1.png`），不要复用现有 `resource/pic1.png` 等键。若需要从原始资料同步新课，在 `scripts/sync-content.mjs` 的文件列表追加源路径与目标路径。

第一课的四节实操共用一个 `sensor-lab` 项目，可以分别阅读 [VS Code](src/content/lesson-001-workshop.md#vs-code)、[Git 与 GitHub](src/content/lesson-001-workshop.md#git-与-github)、[Linux 环境](src/content/lesson-001-workshop.md#linux-环境) 和 [AI 与 Agent](src/content/lesson-001-workshop.md#ai-与-agent)。网站会将这份实操正文接在同步的第一课原文后面，运行 `sync:content` 时仍可保留实操部分。新增配图存放在 `public/course-assets/lesson-001/`，Markdown 中使用相对路径，页面从 `workshopDimensions` 读取原图尺寸，图注来自 Markdown 替代文本。

## 验证

```bash
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
```

单元测试检查 Markdown 清理与目录提取；浏览器测试覆盖桌面和手机上的课程导航、正文图片、复制、主题持久化、目录深链接、图片弹窗、空状态和横向溢出。Playwright 自动启动 5173 端口开发服务器，可通过 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定已有 Chromium 可执行文件。测试失败时截图和跟踪文件写入 `test-results/`。

Linux 初次运行若缺少浏览器系统库，可使用 `npx playwright install --with-deps chromium` 安装所需运行库。

## 静态部署

将 `npm run build` 生成的 `dist/` 部署到静态服务器。网站使用 BrowserRouter，服务器需要将不存在的页面路径回退到 `index.html`，才能直接打开或刷新 `/chapters`、`/lessons/lesson-001` 等地址；真实静态资源仍按文件提供。

部署到子目录（例如 `/academy/`）时使用：

```bash
npm run build -- --base=/academy/
```

Vite 会设置 `import.meta.env.BASE_URL`，路由和教学截图会同步使用该前缀；服务器回退目标也应是 `/academy/index.html`。更新时一并上传完整 `dist/`，让 `index.html` 和不带哈希的 `course-assets/` 重新验证缓存，带哈希的 `assets/` 可以长期缓存。

import { access, copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const files = [
  ['rw-algorithm-train-2027/tutorial/Lesson001-Environment_Setup.md', 'src/content/lesson-001.md'],
  ...[1, 2, 3, 4].map((number) => [
    `rw-algorithm-train-2027/tutorial/resource/pic${number}.png`,
    `public/course-assets/lesson-001/pic${number}.png`,
  ]),
]

async function syncContent() {
  // Validate the whole source first, so a missing checkout does not partially sync.
  for (const [source] of files) {
    try {
      await access(new URL(source, root))
    } catch {
      throw new Error(
        `无法同步课程：缺少源文件 ${fileURLToPath(new URL(source, root))}。请先恢复 rw-algorithm-train-2027 原始资料目录。已同步的网站内容仍可直接用于开发和构建。`,
      )
    }
  }

  await mkdir(new URL('src/content/', root), { recursive: true })
  await mkdir(new URL('public/course-assets/lesson-001/', root), { recursive: true })
  await Promise.all(files.map(([source, destination]) => copyFile(new URL(source, root), new URL(destination, root))))
  console.log('已同步第一课原始 Markdown 和 4 张截图；原始资料未作修改。')
}

syncContent().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})

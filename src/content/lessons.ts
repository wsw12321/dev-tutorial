import lesson001Raw from './lesson-001.md?raw'
import lesson001Workshop from './lesson-001-workshop.md?raw'
import { prepareLesson, type LessonHeading } from '../lib/markdown'

export interface Lesson {
  id: string
  number: number
  title: string
  description: string
  author: string
  series: string
  courseTitle: string
  status: 'published'
  body: string
  headings: LessonHeading[]
  sourcePath: string
  topics: string[]
}

export interface LessonImage {
  src: string
  alt: string
  width?: number
  height?: number
}

const firstLesson = prepareLesson([lesson001Raw, lesson001Workshop].join('\n\n'))

export const lessons: Lesson[] = [
  {
    id: 'lesson-001',
    number: 1,
    title: '环境搭建',
    description: '准备网络与编辑器，运行一个传感器读数程序，再用 Git 保存、在 Linux 复现，并用 AI 补上边界测试。',
    author: firstLesson.metadata.author,
    series: firstLesson.metadata.series,
    courseTitle: firstLesson.metadata.title,
    status: 'published',
    body: firstLesson.body,
    headings: firstLesson.headings,
    sourcePath: 'rw-algorithm-train-2027/tutorial/Lesson001-Environment_Setup.md',
    topics: ['科学上网', 'VS Code', 'Git 与 GitHub', 'Linux 环境', 'AI 与 Agent'],
  },
]

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}

const imageDescriptions = [
  '订阅购买页面，展示可选套餐及订购入口',
  '仪表盘的一键订阅菜单，选择复制订阅地址',
  'Sparkle 订阅管理页面，在顶部粘贴订阅地址并导入，选中已导入的订阅',
  'Sparkle 代理组页面，展示节点列表、延迟测速结果和系统代理开关',
]

const imageDimensions = [[2842, 1494], [2825, 1478], [1824, 1316], [1848, 1348]]

export const lessonImages: Record<string, LessonImage> = Object.fromEntries(
  imageDescriptions.map((alt, index) => [
    `resource/pic${index + 1}.png`,
    { src: `${import.meta.env.BASE_URL}course-assets/lesson-001/pic${index + 1}.png`, alt, width: imageDimensions[index][0], height: imageDimensions[index][1] },
  ]),
)

const workshopAssetPrefix = '../../public/course-assets/lesson-001/'
const workshopDimensions: Record<string, [number, number]> = {
  'vscode-layout.png': [1200, 796],
  'git-stages.png': [1600, 972],
  'wsl-paths.png': [1600, 916],
  'ubuntu-alongside.png': [970, 690],
  'agent-cases.png': [1600, 800],
}

export function resolveLessonImage(source: string, alt = ''): LessonImage | undefined {
  if (!source.startsWith(workshopAssetPrefix)) return lessonImages[source.replace(/^\.\//, '')]

  const name = source.slice(workshopAssetPrefix.length)
  const size = workshopDimensions[name]
  if (!size) return undefined
  return { src: `${import.meta.env.BASE_URL}course-assets/lesson-001/${name}`, alt, width: size[0], height: size[1] }
}

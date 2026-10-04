import lesson001Raw from './lesson-001.md?raw'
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

const firstLesson = prepareLesson(lesson001Raw)

export const lessons: Lesson[] = [
  {
    id: 'lesson-001',
    number: 1,
    title: '环境搭建',
    description: '认识算法开发的基础工具，从网络环境开始，为之后的学习做好准备。',
    author: firstLesson.metadata.author,
    series: firstLesson.metadata.series,
    courseTitle: firstLesson.metadata.title,
    status: 'published',
    body: firstLesson.body,
    headings: firstLesson.headings,
    sourcePath: 'rw-algorithm-train-2027/tutorial/Lesson001-Environment_Setup.md',
    topics: ['科学上网', 'VS Code', 'Git 与 GitHub', 'Linux', 'AI 与 Agent'],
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

export function resolveLessonImage(source: string): LessonImage | undefined {
  return lessonImages[source.replace(/^\.\//, '')]
}

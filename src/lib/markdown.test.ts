import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { prepareLesson } from './markdown'

const source = readFileSync(new URL('../content/lesson-001.md', import.meta.url), 'utf8')

describe('prepareLesson', () => {
  it('extracts the original title and attribution, removing print metadata from the body', () => {
    const { body, metadata } = prepareLesson(source)

    expect(metadata).toEqual({
      series: 'RoboMaster 算法组基础教学',
      title: '算法开发 0 基础入门课',
      subtitle: '第一课：环境搭建',
      author: '五水',
    })
    expect(body).not.toMatch(/puppeteer:|printBackground:|@import|lesson-header|\[TOC\]|<h1>/)
    expect(body.startsWith('## 环境概览')).toBe(true)
  })

  it('includes only the five actual headings in the published lesson', () => {
    expect(prepareLesson(source).headings).toEqual([
      { id: '环境概览', title: '环境概览', level: 2 },
      { id: '科学上网', title: '科学上网', level: 2 },
      { id: '喵喵工具的下载', title: '喵喵工具的下载', level: 3 },
      { id: '订阅的购买', title: '订阅的购买', level: 3 },
      { id: '工具的使用', title: '工具的使用', level: 3 },
    ])
  })

  it('ignores heading-like lines inside fenced code blocks', () => {
    const raw = '## Actual heading\n\n```md\n## Not a heading\n```\n\n### Next heading'
    expect(prepareLesson(raw).headings.map((heading) => heading.title)).toEqual(['Actual heading', 'Next heading'])
    expect(prepareLesson(raw).body).toContain('## Not a heading')
  })

  it('preserves editor directive examples when they appear inside code blocks', () => {
    const raw = '## Examples\n\n```md\n[TOC]\n<!-- @import "demo.less" -->\n<div class="lesson-header"><h1>Example</h1></div>\n```'
    const result = prepareLesson(raw)
    expect(result.body).toBe(raw)
    expect(result.metadata.title).toBe('')
  })

  it('uses GitHub-compatible anchors for repeated and formatted headings', () => {
    const raw = '## [Hello](https://example.com) **World**!\n\n## Hello World!\n\n### `Git` & Linux'
    expect(prepareLesson(raw).headings).toEqual([
      { id: 'hello-world', title: 'Hello World!', level: 2 },
      { id: 'hello-world-1', title: 'Hello World!', level: 2 },
      { id: 'git--linux', title: 'Git & Linux', level: 3 },
    ])
  })

  it('preserves the entire instructional body, links, and all four image references', () => {
    const { body } = prepareLesson(source)
    expect(body).toBe(source.slice(source.indexOf('## 环境概览')).trim())
    for (const number of [1, 2, 3, 4]) expect(body).toContain(`![](resource/pic${number}.png)`)
    expect(body).toContain('https://pan.ustc.edu.cn/share/index/36246c55017b493aa1b2')
    expect(body).toContain('**agJybyxp**')
    expect(body).toContain('https://gw-2.smjc2.com/#/register?code=agJybyxp')
    expect(body).toContain('`https://sub-1.smjcdh.top/smjc/api/v1/client/subscribe?token=674c***************`')
  })

  it('accepts CRLF source files and optional wrappers', () => {
    const raw = '\uFEFF---\r\npuppeteer:\r\n  format: A4\r\n---\r\n\r\n[TOC]\r\n\r\n## 开始\r\n\r\n正文'
    const result = prepareLesson(raw)
    expect(result.body).toBe('## 开始\r\n\r\n正文')
    expect(result.metadata).toEqual({ series: '', title: '', subtitle: '', author: '' })
    expect(result.headings).toEqual([{ id: '开始', title: '开始', level: 2 }])
  })
})

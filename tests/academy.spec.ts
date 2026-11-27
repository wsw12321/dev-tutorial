import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const lessonPath = '/lessons/lesson-001'
const expectedHeadings = ['环境概览', '科学上网', '喵喵工具的下载', '订阅的购买', '工具的使用']

async function expectNoHorizontalOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
}

test('从首页进入章节并阅读第一课', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByRole('link', { name: '查看教程', exact: true }).click()
  await expect(page).toHaveURL('/chapters')
  await expect(page.getByRole('heading', { name: '算法开发 0 基础入门课' })).toBeVisible()
  await expect(page.getByRole('heading', { name: '下一段探索，正在准备中' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.getByRole('main').getByRole('link', { name: '开始学习', exact: true }).click()
  await expect(page).toHaveURL(lessonPath)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('环境搭建')
  await page.getByRole('link', { name: '返回课程目录', exact: true }).click()
  await expect(page).toHaveURL('/chapters')
})

test('完整呈现源文标题和四张可加载图片，隐藏编辑器配置', async ({ page }) => {
  await page.goto(lessonPath)
  const body = page.locator('.lesson-prose')
  await expect(body.getByRole('heading')).toHaveText(expectedHeadings)
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(body).not.toContainText(/puppeteer:|printBackground|\[TOC\]|@import|lesson-header/)
  await expect(page.getByText('原文提到的「AI 与 Agent」详细章节尚未更新。')).toBeVisible()
  await expect(body.getByRole('img')).toHaveCount(4)
  for (const img of await body.getByRole('img').all()) {
    await img.scrollIntoViewIfNeeded()
    await expect(img).toHaveAttribute('alt', /.+/)
    await expect.poll(() => img.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true)
    await expectNoHorizontalOverflow(page)
  }
  await expect(body.locator('code').filter({ hasText: 'subscribe?token=' })).toHaveCount(1)
  await expect(body.locator('a[href*="subscribe?token="]')).toHaveCount(0)
})

test('三毛机场注册链接可以复制', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto(lessonPath)
  const copy = page.getByRole('button', { name: '复制网址 https://gw-2.smjc2.com/#/register?code=agJybyxp', exact: true })
  await copy.click()
  await expect(copy).toHaveText('已复制')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://gw-2.smjc2.com/#/register?code=agJybyxp')
})

test('图片放大后按 Esc 关闭并恢复键盘焦点', async ({ page }) => {
  await page.goto(lessonPath)
  const trigger = page.getByRole('button', { name: /^放大图片：/ }).first()
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('img')).toHaveAttribute('src', /course-assets\/lesson-001\/pic1\.png$/)
  await expect(dialog.getByRole('button', { name: '关闭大图' })).toBeFocused()
  await expectNoHorizontalOverflow(page)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('浅色、深色与跟随系统可以切换并持久保存', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/chapters')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  const chooseTheme = async (label: string) => {
    await page.getByRole('button', { name: '切换主题' }).click()
    await page.getByRole('button', { name: label, exact: true }).click()
  }
  await chooseTheme('深色模式')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => localStorage.getItem('rw-theme'))).toBe('dark')
  await chooseTheme('浅色模式')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await chooseTheme('跟随系统')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  expect(await page.evaluate(() => localStorage.getItem('rw-theme'))).toBe('system')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('课内目录可定位并高亮当前小节，深链接刷新仍可打开', async ({ page, isMobile }) => {
  await page.goto(lessonPath)
  if (isMobile) await page.getByRole('button', { name: '本课目录', exact: true }).click()
  const toc = isMobile ? page.locator('#mobile-toc-content') : page.locator('.toc-sidebar')
  await expect(toc.getByRole('link')).toHaveText(expectedHeadings)
  await toc.getByRole('link', { name: '工具的使用', exact: true }).click()
  await expect(page).toHaveURL(new RegExp(`${lessonPath}#`))
  await expect(page.getByRole('heading', { name: '工具的使用', exact: true })).toBeInViewport()
  if (isMobile) await expect(page.locator('#mobile-toc-content')).toHaveCount(0)
  else await expect(toc.getByRole('link', { name: '工具的使用', exact: true })).toHaveAttribute('aria-current', 'location')
  await page.reload()
  await expect(page.getByRole('heading', { name: '工具的使用', exact: true })).toBeInViewport()
  await expectNoHorizontalOverflow(page)
  if (!isMobile) {
    const progress = page.getByRole('progressbar', { name: '阅读进度' })
    await expect(progress).toHaveAttribute('aria-valuenow', /^(?:[1-9]\d?|100)$/)
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded()
    await expect(progress).toHaveAttribute('aria-valuenow', '100')
  }
})

test('手机导航可展开并在页面跳转后关闭', async ({ page, isMobile }) => {
  test.skip(!isMobile, '此用例验证折叠后的手机导航')
  await page.goto('/')
  await page.getByRole('button', { name: '打开导航' }).click()
  await expect(page.getByRole('button', { name: '关闭导航' })).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('navigation', { name: '主导航' }).getByRole('link', { name: '课程目录' }).click()
  await expect(page).toHaveURL('/chapters')
  await expect(page.getByRole('button', { name: '打开导航' })).toHaveAttribute('aria-expanded', 'false')
})

test('未知页面和未发布课程提供可返回的空状态', async ({ page }) => {
  await page.goto('/not-a-page')
  await expect(page.getByRole('heading', { name: '这条探索路线还不存在' })).toBeVisible()
  await page.getByRole('link', { name: '查看课程', exact: true }).click()
  await expect(page).toHaveURL('/chapters')
  await page.goto('/lessons/lesson-999')
  await expect(page.getByRole('heading', { name: '这节课还没有上线' })).toBeVisible()
  await page.getByRole('link', { name: '返回课程目录', exact: true }).click()
  await expect(page).toHaveURL('/chapters')
})

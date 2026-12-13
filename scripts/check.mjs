import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const base = process.env.OZIM_URL || 'http://127.0.0.1:5173'
const browserStorage = process.env.OZIM_STORAGE === 'browser'
const output = 'output/playwright/'
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (err) => errors.push(String(err)))
  page.setDefaultTimeout(4000)
  await page.goto(base)
  const btn = (name, scope = page) => scope.getByRole('button', { name, exact: true }).first()
  const panel = page.getByRole('dialog')
  const click = async (name) => btn(name, panel).click()
  const shot = async (file) => page.screenshot({ path: output + file + '.jpg', quality: 92 })
  await page.evaluate(() => document.fonts.ready)
  await shot('desktop')
  const catalog = page.getByRole('region', { name: 'Каталог площадок' })
  await page.getByRole('link', { name: 'Найти площадку', exact: true }).click()
  assert.equal(new URL(page.url()).hash, '#catalog')
  assert.equal(await catalog.getByRole('article').count(), 6)
  await catalog.getByRole('heading', { level: 2 }).scrollIntoViewIfNeeded()
  await shot('catalog-desktop')
  await catalog.getByRole('button', { name: 'Фото и видео', exact: true }).click()
  assert.equal(await catalog.getByRole('article').count(), 1)
  await catalog.getByRole('combobox', { name: 'Мой возраст' }).selectOption('17')
  assert.match(await catalog.getByRole('article').innerText(), /Киностудия[\s\S]+Можно самостоятельно/)
  await catalog.getByRole('button', { name: 'Выбрать время · Киностудия' }).click()
  await panel.getByText('Можно прийти самостоятельно после одобрения заявки.').waitFor()
  await click('Каталог')
  assert.equal(await catalog.getByRole('article').count(), 1)
  await catalog.getByRole('searchbox').fill('бассейн')
  await catalog.getByRole('heading', { name: 'Площадки не найдены' }).waitFor()
  await catalog.getByRole('button', { name: 'Сбросить фильтры' }).click()
  assert.equal(await catalog.getByRole('article').count(), 6)
  await catalog.getByRole('searchbox').fill('проектор')
  assert.match(await catalog.getByRole('article').innerText(), /Выставочный зал/)
  await catalog.getByRole('searchbox').clear()
  await page.getByRole('banner').getByRole('link', { name: 'OZIM', exact: true }).click()
  await btn('Начать').click()
  await panel.getByRole('searchbox').fill('Сходить в бассейн')
  assert.match(await panel.innerText(), /Пока нет/)
  await panel.getByRole('searchbox').fill('Хочу записать песню')
  await panel.getByText('Музыкальная студия').click()
  await click('15')
  await panel.getByText(/согласие родителя/).waitFor()
  await click('15:00')
  assert(await btn('Создать заявку', panel).isDisabled())
  await panel.getByRole('checkbox').check()
  await shot('booking')
  await click('Создать заявку')
  await panel.getByText('На рассмотрении').waitFor()
  await click('Панель организации')
  await click('Одобрить')
  await panel.getByText('Одобрено').waitFor()
  await click('Мои заявки')
  await click('OZIM Pass')
  await panel.getByText(/Недействителен/).waitFor()
  await shot('pass')
  await page.reload()
  await btn('Мои заявки').click()
  await panel.getByText('Одобрено').waitFor()
  await page.keyboard.press('Escape')
  await btn('Начать').click()
  await panel.getByText('Музыкальная студия').click()
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('dialog button')].find((b) => b.textContent === '15:00')?.disabled,
  )
  await page.keyboard.press('Escape')
  await btn('Начать').click()
  await panel.getByText('Коворкинг').click()
  await click('16:00')
  await click('Создать заявку')
  await click('Панель организации')
  await click('Отклонить')
  await panel.getByText('Отклонено').waitFor()
  await page.keyboard.press('Escape')
  const other = await browser.newPage()
  if (browserStorage) {
    await other.goto(base)
    await btn('Мои заявки', other).click()
    await other.getByText('Заявок пока нет').waitFor()
  } else {
    assert.deepEqual(await (await other.request.get(base + '/api/requests')).json(), [])
    const slots = await (await page.request.get(base + '/api/requests')).json()
    assert.equal(slots.length, 2)
    assert.equal(
      (
        await page.request.post(base + '/api/requests', { data: { ...slots[1], accepted: true } })
      ).status(),
      409,
    )
    assert.equal(
      (
        await page.request.post(base + '/api/requests', {
          data: { ...slots[1], time: '17:00', accepted: false },
        })
      ).status(),
      400,
    )
    assert.equal(
      (
        await other.request.patch(base + '/api/requests', {
          data: { id: slots[1].id, status: 'cancelled' },
        })
      ).status(),
      409,
    )
  }
  await other.close()
  await btn('Мои заявки').click()
  page.once('dialog', (d) => d.accept())
  await click('Отменить')
  await panel.getByText('Отменено').waitFor()
  await page.keyboard.press('Escape')
  await btn('Начать').click()
  await panel.getByText('Музыкальная студия').click()
  assert(await btn('15:00', panel).isEnabled())
  await page.keyboard.press('Escape')
  console.log(
    'Search, age restriction, booking, approval, pass, rejection, duplicate and session checks passed',
  )
  await btn('Следующее фото').click()
  await shot('second')
  await btn('Следующее фото').click()
  await shot('third')
  await btn('Следующее фото').click()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.mouse.move(0, 0)
  await shot('mobile')
  await btn('Меню').click()
  await btn('Қазақша').click()
  await page.reload()
  await btn('Бастау').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await shot('kk-mobile')
  await page.getByRole('link', { name: 'Алаң табу', exact: true }).click()
  assert.equal(new URL(page.url()).hash, '#catalog')
  await page.reload()
  const mobileCatalog = page.getByRole('region', { name: 'Алаңдар каталогы' })
  await mobileCatalog.getByRole('heading', { level: 2 }).waitFor()
  const catalogPosition = await mobileCatalog.evaluate((section) => section.getBoundingClientRect().top)
  assert(catalogPosition >= 0 && catalogPosition < 250, 'Catalog deep link scrolls into view')
  assert.equal(await mobileCatalog.getByRole('article').count(), 6)
  await shot('catalog-mobile')
  await btn('Бастау').click()
  await panel.getByRole('searchbox').fill('Фильм түсіру')
  await panel.getByText('Киностудия').click()
  await click('17')
  await click('17:00')
  await click('Өтінім беру')
  await panel.getByText('Қаралуда').waitFor()
  await page.keyboard.press('Escape')
  for (const width of [320, 375, 390, 430, 768, 900, 1081, 1280, 1440]) {
    await page.setViewportSize({ width, height: width === 320 ? 640 : 850 })
    if ([320, 1081, 1440].includes(width)) await shot('kk-' + width)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    assert.equal(overflow, 0, 'Horizontal overflow at ' + width)
  }
  await btn('ҚАЗ').click()
  await btn('Русский').click()
  await btn('Творчество').click()
  await btn('Музыку').click()
  await btn('16').click()
  await btn('Посмотреть условия').click()
  await panel.getByText('Музыкальная студия').waitFor()
  await page.keyboard.press('Escape')
  await page.getByText('Кому подходит OZIM?').click()
  await page.getByText(/Подросткам 15–17 лет из/).waitFor()
  assert.deepEqual(errors, [])
  console.log('Kazakh, mobile, responsive widths, quiz, FAQ passed')
} finally {
  await browser.close()
}

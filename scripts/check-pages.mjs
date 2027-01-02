import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const root = process.argv[2] || pathToFileURL('site/index.html').href
const browser = await chromium.launch({executablePath: process.env.CHROMIUM || undefined})
try {
  for (const width of [1440, 1024, 768, 390, 320]) {
    const page = await browser.newPage({
      viewport: {width, height: width > 800 ? 920 : 844},
      reducedMotion: width < 800 ? 'reduce' : 'no-preference'
    })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
    page.on('request', r => { if (!r.url().startsWith(new URL('.', root).href)) errors.push(r.url()) })
    page.setDefaultTimeout(4500)
    await page.goto(root)
    const $ = s => page.locator(s)
    const layout = async () => {
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.href)), [])
    }
    await layout()
    assert.equal(await $('#aurora').evaluate(sky => getComputedStyle(sky).animationName),
      width < 800 ? 'none' : 'northern-lights')
    assert.equal(await $('html').evaluate(el => getComputedStyle(el).colorScheme), 'dark')
    assert.equal(await $('#arc').evaluate(el => el.width > 0 && el.height > 0), true)
    assert.equal(await page.evaluate(() => ['body', 'article', '.studio'].every(selector => {
      const channels = getComputedStyle(document.querySelector(selector)).backgroundColor.match(/[0-9.]+/g)
      return channels.slice(0,3).every(c => Number(c) < 80)
    })), true)
    assert.equal(await $('.github.ico').last().evaluate(icon => getComputedStyle(icon).paddingLeft), '0px')
    if (width < 800) assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    assert.equal(await $('html').getAttribute('lang'), 'vi')
    assert.deepEqual(await $('a.button[href="https://apps.microsoft.com/detail/9PM3J1706SX2"]').allTextContents(),
      ['Tải từ Microsoft Store', 'Tải từ Microsoft Store'])
    assert.equal(await $('#whats-new h2').textContent(), 'Có gì mới?')
    assert.equal(await $('#modes h2').textContent(), 'So sánh các chế độ dịch')
    assert.equal(await $('.requirements h3').textContent(), 'Yêu cầu hệ thống')
    assert.equal(await $('#faq a[href$="?template=bug_report.yml"]').textContent(), 'Báo lỗi')
    const aiTerms = $('#ai-recreation')
    assert.match(await aiTerms.locator('summary').innerText(), /tái tạo V-Bridge/)
    assert.match(await aiTerms.locator('p').first().textContent(), /cho phép trước bằng văn bản/)
    assert.equal(await aiTerms.locator('a').first().getAttribute('href'), 'https://github.com/MinhHau0747/v-bridge-releases/blob/main/EULA-Bridge.txt')
    assert.match(await $('h1').innerText(), /tiếng Anh/)
    assert.equal(await $('#target').getAttribute('lang'), 'en')
    assert.match(await $('#source').innerText(), /ba giờ/)
    if (width < 800) assert.match(await $('#target').innerText(), /3 PM/)
    assert.equal(await $('#demo').getAttribute('data-phase'), width < 800 ? 'result' : 'source')
    assert.equal(await $('#direction').textContent(), 'VI → EN')
    assert.equal(await $('#meter i').count(), 41)
    assert.equal(await $('#whats-new .eyebrow').textContent(), 'V-Bridge 5.8.1')
    assert.match(await $('.release-highlights').innerText(), /Thiết lập → Cập nhật → Có gì mới/)
    const links = await page.evaluate(() => [...new Set([...document.links].map(a => a.href).filter(h => h.includes('/releases/download/')))].sort())
    assert.equal(links.length, 5)
    assert.ok(links.every(link => link.includes('/releases/download/v5.8.1/')))
    assert.deepEqual(links, [...new Set(readFileSync('README.md','utf8').match(/https:\/\/github\.com\/[^)\s"]+\/releases\/download\/[^)\s"]+/g))].sort())
    if (width >= 800) await page.waitForSelector('#demo[data-phase="result"]')
    if (process.env.PREVIEW) await page.screenshot({path:'.git/vi-'+width+'.png'})
    await $('#de').click()
    assert.match(await $('h1').innerText(), /tiếng Đức/)
    assert.match(await $('#target').innerText(), /Bericht/)
    await $('#listen').click()
    assert.match(await $('#note').innerText(), /giọng|thiết bị/)
    await $('#swap').click()
    assert.equal(await $('#target').getAttribute('lang'), 'vi')
    assert.equal(await $('#direction').textContent(), 'DE → VI')
    await $('#swap').click()
    await page.keyboard.down('t')
    assert.ok(await $('#demo.active').count())
    await page.keyboard.up('t')
    assert.equal(await $('#demo.active').count(), 0)
    assert.doesNotMatch(await $('#target').innerText(), /Bericht/)
    await $('#lang').click()
    assert.equal(await $('html').getAttribute('lang'), 'en')
    assert.deepEqual(await $('a.button[href="https://apps.microsoft.com/detail/9PM3J1706SX2"]').allTextContents(),
      ['Get it from Microsoft Store', 'Get it from Microsoft Store'])
    assert.equal(await $('#whats-new h2').textContent(), 'What’s new')
    assert.match(await $('.release-highlights').innerText(), /Settings → Updates → What’s New/)
    assert.equal(await $('#modes h2').textContent(), 'Compare translation modes')
    assert.equal(await $('.requirements h3').textContent(), 'System requirements')
    assert.equal(await $('#faq a[href$="?template=bug_report.yml"]').textContent(), 'Report a bug')
    assert.match(await $('h1').innerText(), /German/)
    await layout()
    await $('#en').click()
    assert.match(await $('h1').innerText(), /English/)
    if (width < 900) {
      await $('#menu').click()
      assert.ok(await $('nav').isVisible())
    }
    await $('nav a[href="#guide"]').click()
    const shots = ['get-started-580.png', 'speak-580.png', 'two-way-580.png', 'history-580.png']
    for (const [i, button] of (await $('#steps button').all()).entries()) {
      await button.click()
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      await $('#shot').evaluate(img => img.decode())
      assert.equal(await $('#shot').getAttribute('src'), shots[i])
      assert.match(await $('#caption').innerText(), /^V-Bridge 5\.8\.0 · /)
    }
    await $('#zoom').click()
    assert.ok(await $('dialog').isVisible())
    await page.keyboard.press('Escape')
    await $('summary').first().click()
    assert.ok(await $('details[open] p').first().isVisible())
    await $('#download a[href="#ai-recreation"]').click()
    assert.ok(await aiTerms.locator('p').first().isVisible())
    assert.match(await aiTerms.locator('a').last().getAttribute('href'), /blob\/v5\.8\.1\/EULA-Bridge\.txt$/)
    assert.match(await aiTerms.innerText(), /prior written permission/)
    assert.match(await aiTerms.innerText(), /troubleshooting/)
    assert.match(await aiTerms.innerText(), /Section 3.1/)
    assert.equal(await $('#download a[href="#ai-recreation"]').count(), 1)
    await layout()
    assert.deepEqual(errors, [])
    console.log(width, 'VI/EN, German, both directions, T, guide, FAQ, release information, modes and layout OK')
    await page.close()
  }
} finally { await browser.close() }

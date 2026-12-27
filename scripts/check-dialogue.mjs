import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({executablePath: process.env.CHROMIUM || undefined})
const root = process.argv[2] || pathToFileURL('site/index.html').href
try {
  for (const width of [1280, 360]) {
    const page = await browser.newPage({viewport:{width,height:900}})
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.setDefaultTimeout(3500)
    await page.addInitScript(() => {
      window.spoken = []
      Object.defineProperty(window, 'speechSynthesis', {value:{
        getVoices: () => ['vi-VN','en-US','de-DE'].map(lang => ({lang,localService:true})),
        speak: utterance => { window.spoken.push(utterance.lang) },
        cancel() {}
      }})
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text } }
    })
    await page.clock.install({time:new Date('2026-01-01T00:00:00Z')})
    await page.clock.pauseAt(new Date('2026-01-01T00:00:10Z'))
    await page.goto(root)
    const $ = id => page.locator('#'+id)
    const advance = ms => page.clock.runFor(ms)
    const click = id => $(id).evaluate(b => b.click())
    const turn = () => $('demo').getAttribute('data-turn')
    const phase = () => $('demo').getAttribute('data-phase')
    const words = () => page.evaluate(() => window.spoken)
    await $('demo').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => document.getElementById('demo').dataset.running === 'true')
    const height = (await $('studio').boundingBox()).height
    for (let i=0; i<6; i++) {
      assert.equal(await turn(), String(i+1))
      assert.equal(await phase(), 'source')
      const lineTop = (await $('source').boundingBox()).y
      assert.equal(await $('direction').innerText(), i%2 ? 'EN → VI' : 'VI → EN')
      await advance(2000)
      assert.equal(await phase(), 'translating')
      await advance(1200)
      assert.equal(await phase(), 'result')
      assert.ok((await $('target').textContent()).length > 12)
      assert.ok(Math.abs((await $('studio').boundingBox()).height-height) < 2)
      assert.ok(Math.abs((await $('source').boundingBox()).y - lineTop) < 2, 'the source line moved during translation')
      await advance(3200)
    }
    assert.equal(await turn(), '1')
    assert.deepEqual(await words(), [])
    await click('autoplay')
    await advance(13000)
    assert.equal(await turn(),'1')
    assert.equal(await $('demo').getAttribute('data-running'),'false')
    await click('de')
    assert.equal(await page.locator('#target span').count(), 0, 'paused translations should be fully visible')
    assert.match(await $('target').textContent(), /Bericht/)
    await click('autoplay')
    await click('read')
    await advance(9300)
    assert.deepEqual(await words(), ['de-DE','vi-VN'])
    await click('read')
    await click('replay')
    assert.equal(await turn(),'1')
    await advance(7000)
    assert.equal(await $('direction').innerText(),'DE → VI')
    await page.keyboard.down('t')
    await page.keyboard.up('t')
    assert.equal(await $('direction').innerText(),'VI → DE')
    assert.equal(await $('demo').getAttribute('data-running'),'false')
    await click('replay')
    await page.evaluate(() => window.scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
    await page.waitForFunction(() => document.getElementById('demo').dataset.running === 'false')
    await advance(10000)
    assert.equal(await turn(),'1')
    await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}))
    await page.waitForFunction(() => document.getElementById('demo').dataset.running === 'true')
    await advance(6500)
    assert.equal(await turn(),'2')
    assert.deepEqual(errors, [])
    console.log(width, 'OK: six turns, loop, mute, pause, replay, German audio fixture, T and scroll')
    await page.close()
  }
} finally { await browser.close() }

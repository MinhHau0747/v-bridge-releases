import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined})
try {
  for (const width of [1440, 1024, 390, 320]) {
    const page = await browser.newPage({viewport:{width, height:width > 1000 ? 900 : 844}, reducedMotion:'no-preference'})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.goto(process.argv[2] || pathToFileURL('site/index.html').href)
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.locator('#meteors[aria-hidden=true]').count(),1)
    const result = await page.evaluate(() => {
      const box = document.getElementById('meteors')
      const tracks = [...box.querySelectorAll('i')]
      return tracks.map(star => {
        const [animation] = star.getAnimations()
        animation.pause()
        const sample = time => {
          animation.currentTime = time + animation.effect.getTiming().delay
          const pos = star.getBoundingClientRect()
          return {x:pos.left,y:pos.top,opacity:Number(getComputedStyle(star).opacity)}
        }
        return {a:sample(200), b:sample(620), end:sample(1800),interactive:getComputedStyle(star).pointerEvents}
      })
    })
    assert.ok(result.length>=4)
    for(const {a,b,end,interactive} of result) {
      assert.ok(b.x < a.x-35 && b.y > a.y+8 && b.opacity>.25)
      assert.equal(end.opacity,0)
      assert.equal(interactive,'none')
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    if (process.env.PREVIEW) {
      await page.evaluate(()=>document.querySelectorAll('#meteors i').forEach((star,i)=>{
        const [animation]=star.getAnimations()
        animation.currentTime=animation.effect.getTiming().delay + (i===0 ? 590 : i===1 ? 390 : 2200)
      }))
      await page.screenshot({path:'.git/meteor-'+width+'.png'})
    }
    await page.emulateMedia({reducedMotion:'reduce'})
    assert.equal(await page.locator('#meteors').isVisible(),false)
    assert.equal(await page.evaluate(()=>document.querySelector('#meteors').getAnimations({subtree:true}).length),0)
    assert.deepEqual(errors,[])
    console.log(width,'OK: movement, fade-out, no pointer capture, no overflow, reduced motion')
    await page.close()
  }
} finally {await browser.close()}

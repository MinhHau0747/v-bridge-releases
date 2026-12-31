const byId = id => document.getElementById(id)
const root = document.documentElement
const aiTerms = byId('ai-recreation')
if (location.hash === '#ai-recreation') aiTerms.open = true
document.querySelector('a[href="#ai-recreation"]').addEventListener('click', () => { aiTerms.open = true })

const phrases = [...document.querySelectorAll('[data-en]')]
phrases.forEach(node => { node.dataset.vi = node.textContent })
const choose = (vi, en) => root.lang === 'vi' ? vi : en
// Alternating pairs keep the same meeting context in both language modes.
const dialogue = [
  ['Tôi sẽ gửi báo cáo trước ba giờ chiều.', 'I’ll send the report by 3 PM.', 'Ich schicke den Bericht bis 15 Uhr.'],
  ['Bạn thêm số liệu tháng này được không?', 'Can you add this month’s figures?', 'Können Sie die aktuellen Monatszahlen ergänzen?'],
  ['Được, tôi sẽ thêm vào trang đầu.', 'Sure, I’ll put them on the first page.', 'Ja, ich ergänze sie auf der ersten Seite.'],
  ['Mình xem lại lúc bốn giờ nhé?', 'Shall we review it at four?', 'Besprechen wir ihn um 16 Uhr?'],
  ['Được, tôi sẽ gửi lời mời họp.', 'Yes, I’ll send a meeting invite.', 'Ja, ich schicke eine Einladung.'],
  ['Tuyệt, hẹn gặp bạn lúc bốn giờ!', 'Great, see you at four!', 'Prima, bis 16 Uhr!']
]
const demo = byId('demo')
const talk = byId('talk')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const synth = window.speechSynthesis
const note = byId('note')
const durations = {source:1900, translating:450, result:4050}
let pair = 'en'
let turn = 0
let phase = reduced.matches ? 'result' : 'source'
let remaining = durations[phase]
let autoplay = !reduced.matches
let inView = false
let timer, deadline, playing
let audio = false
let manual = reduced.matches
const incoming = () => turn % 2 === 1
const running = () => autoplay && inView && !document.hidden

function label(id, text) {
  byId(id).title = text
  byId(id).setAttribute('aria-label',text)
}
function hint() {
  note.textContent = choose('Mô phỏng · Không thu âm', 'Demo · No recording')
}
function controls() {
  demo.dataset.running = String(running())
  demo.dataset.turn = turn + 1
  demo.dataset.phase = phase
  demo.classList.toggle('incoming', incoming())
  demo.classList.toggle('paused', !autoplay)
  const action = autoplay ? choose('Tạm dừng','Pause') : choose('Phát tiếp','Play')
  byId('autoplay').querySelector('span').textContent = action
  label('autoplay',action)
  label('replay',choose('Phát lại từ đầu','Restart demo'))
  byId('read').setAttribute('aria-pressed',String(audio))
  label('read',audio ? choose('Tắt giọng đọc','Mute translations') : choose('Bật giọng đọc bản dịch','Read translations aloud'))
  byId('counter').textContent = (turn + 1) + ' / ' + dialogue.length
  byId('segments').querySelectorAll('i').forEach((segment, i) => {
    segment.className = i < turn ? 'done' : i === turn ? 'current' : ''
  })
  let status = incoming() ? choose('Alex đang nói','Alex is speaking') : choose('Bạn đang nói','You’re speaking')
  if (phase === 'translating') status = choose('Đang dịch','Translating')
  if (phase === 'result') status = incoming() ? choose('Bạn nghe','You hear') : choose('Alex nghe','Alex hears')
  if (!autoplay && !manual) status = choose('Tạm dừng','Paused')
  if (manual) status = choose('Chế độ thử','Try it yourself')
  if (playing) status = choose('Đang đọc bản dịch','Reading translation')
  if (demo.classList.contains('active')) status = choose('Đang nghe · Mô phỏng','Listening · Demo')
  byId('state').textContent = status
}
function stopVoice() {
  if (playing) {
    playing = null
    synth.cancel()
  }
  demo.classList.remove('speaking')
}
function speak() {
  const line = byId('target')
  const voice = synth?.getVoices().find(v => v.localService && v.lang.split(/[-_]/)[0] === line.lang)
  const unavailable = () => {
    note.textContent = choose('Thiếu giọng đọc trên thiết bị', 'Device voice unavailable')
    controls()
  }
  if (!voice || !window.SpeechSynthesisUtterance) return unavailable()
  const speech = new SpeechSynthesisUtterance(line.textContent)
  speech.lang = voice.lang
  speech.voice = voice
  playing = speech
  demo.classList.add('speaking')
  note.textContent = choose('Giọng mẫu trên thiết bị', 'Device voice')
  controls()
  speech.onend = speech.onerror = event => {
    if (playing !== speech) return
    playing = null
    demo.classList.remove('speaking')
    if (event.type === 'error') unavailable()
    else { hint(); controls() }
  }
  synth.speak(speech)
}
synth?.getVoices()

// One clock owns the demo. Store time left in this phase across pauses.
function freeze() {
  if (timer !== undefined) {
    remaining = Math.max(0, deadline - performance.now())
    clearTimeout(timer)
    timer = undefined
  }
  stopVoice()
}
function schedule() {
  controls()
  if (!running() || timer !== undefined) return
  deadline = performance.now() + remaining
  timer = setTimeout(() => {
    timer = undefined
    if (phase === 'result') {
      turn = (turn + 1) % dialogue.length
      start('source')
    } else start(phase === 'source' ? 'translating' : 'result')
  }, remaining)
}
function words(id, text, time) {
  const parts = text.split(' ')
  byId(id).replaceChildren(...parts.map((part, i) => {
    const word = document.createElement('span')
    word.textContent = (i ? ' ' : '') + part
    word.style.animationDelay = (i * time / parts.length) + 'ms'
    return word
  }))
}
function start(next) {
  freeze()
  phase = next
  remaining = durations[phase]
  hint()
  const from = incoming() ? pair : 'vi'
  const to = incoming() ? 'vi' : pair
  const text = lang => dialogue[turn][{vi:0, en:1, de:2}[lang]]
  byId('from').textContent = from.toUpperCase()
  byId('to').textContent = to.toUpperCase()
  byId('direction').textContent = from.toUpperCase() + ' → ' + to.toUpperCase()
  byId('source').lang = from
  byId('target').lang = to
  if (phase === 'source' && !reduced.matches) words('source',text(from),1600)
  else byId('source').textContent = text(from)
  if (phase === 'result') {
    if (!autoplay || reduced.matches) byId('target').textContent = text(to)
    else words('target',text(to),1050)
  } else byId('target').textContent = '…'
  schedule()
  if (phase === 'result' && audio && running()) speak()
}
function pauseForManual() {
  autoplay = false
  manual = true
  demo.classList.remove('active')
  start('result')
}
function playback(reset) {
  const restart = reset || manual
  manual = false
  autoplay = reset || !autoplay
  demo.classList.remove('active')
  freeze()
  hint()
  if (reset) turn = 0
  if (restart) start('source')
  else schedule()
}
byId('autoplay').onclick = () => playback(false)
byId('replay').onclick = () => playback(true)
dialogue.forEach(() => byId('segments').append(document.createElement('i')))
function updateVisibility() {
  if (!inView || document.hidden) {
    freeze()
    hint()
    demo.classList.remove('active')
  }
  schedule()
}
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting && entry.intersectionRatio >= .25
  updateVisibility()
},{threshold:[0,.25]}).observe(demo)
document.addEventListener('visibilitychange',updateVisibility)
window.addEventListener('pagehide',freeze)
window.addEventListener('pageshow',updateVisibility)
reduced.addEventListener('change', () => { if (reduced.matches) pauseForManual() })

function pairLabels() {
  byId('headline').textContent = pair === 'en' ? choose('Họ nghe tiếng Anh.', 'They hear English.') : choose('Họ nghe tiếng Đức.', 'They hear German.')
  for (const lang of ['en', 'de']) byId(lang).setAttribute('aria-pressed', pair === lang)
}
for (const lang of ['en', 'de']) byId(lang).onclick = () => {
  pair = lang
  pairLabels()
  start('result')
}
byId('swap').onclick = () => {
  turn += incoming() ? -1 : 1
  pauseForManual()
}
byId('listen').onclick = () => {
  if (playing) { stopVoice(); hint(); controls(); return }
  pauseForManual()
  speak()
}
byId('read').onclick = () => {
  audio = !audio
  stopVoice()
  hint()
  controls()
  if (audio && phase === 'result') speak()
}
function press() {
  if (demo.classList.contains('active')) return
  pauseForManual()
  demo.classList.add('active')
  controls()
  note.textContent = choose('Thả để xem câu tiếp theo', 'Release for the next line')
}
function release() {
  if (!demo.classList.contains('active')) return
  turn = (turn + (incoming() ? 1 : 2)) % dialogue.length
  pauseForManual()
}
function cancel() {
  if (!demo.classList.contains('active')) return
  demo.classList.remove('active')
  controls()
  hint()
}
byId('sample').onclick = () => { press(); release() }
byId('history').onclick = () => {
  byId('steps').lastElementChild.click()
  byId('guide').scrollIntoView()
}
talk.onpointerdown = e => {
  if (e.button !== 0) return
  talk.setPointerCapture(e.pointerId)
  press()
}
talk.onpointerup = release
talk.onpointercancel = cancel
talk.onclick = e => { if (e.detail === 0) { press(); release() } }
window.addEventListener('blur', cancel)
window.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.code !== 'KeyT' || document.querySelector('dialog').open) return
  if (inView) press()
})
window.addEventListener('keyup', e => { if (e.code === 'KeyT') release() })

const steps = [...byId('steps').children]
const shots = ['get-started-580.png', 'speak-580.png', 'two-way-580.png', 'history-580.png']
let step = 0
function guide() {
  const title = steps[step].querySelector('strong').textContent
  steps.forEach((button, i) => button.setAttribute('aria-pressed', i === step))
  byId('shot').src = shots[step]
  byId('shot').alt = 'V-Bridge · ' + title
  byId('caption').textContent = 'V-Bridge 5.8.0 · ' + title
}
steps.forEach((button, i) => button.onclick = () => { step = i; guide() })
const modal = document.querySelector('dialog')
byId('zoom').onclick = () => {
  byId('large').src = byId('shot').src
  byId('large').alt = byId('shot').alt
  modal.showModal()
}
byId('close').onclick = () => modal.close()
modal.onclick = e => { if (e.target === modal) modal.close() }
function menu(open) {
  byId('menu').setAttribute('aria-expanded', open)
  byId('nav').classList.toggle('open', open)
}
byId('menu').onclick = () => menu(!byId('nav').classList.contains('open'))
document.addEventListener('click', e => { if (!byId('menu').contains(e.target)) menu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false) })

function language(lang) {
  root.lang = lang
  phrases.forEach(node => { node.textContent = node.dataset[lang] })
  byId('lang').querySelector('span').textContent = lang.toUpperCase()
  byId('lang').setAttribute('aria-label', choose('Switch to English','Đổi sang tiếng Việt'))
  document.title = choose('V-Bridge · Phiên dịch giọng nói hai chiều trên Windows','V-Bridge · Two-way voice translation for Windows')
  for (const [id, label] of [['swap',choose('Đảo chiều','Swap direction')],['listen',choose('Nghe câu mẫu','Listen to the sample')]]) {
    byId(id).setAttribute('aria-label', label)
    byId(id).title = label
  }
  for (const [id,label] of [['sample', choose('Câu mẫu tiếp theo','Next sample')],['history',choose('Hướng dẫn xem lịch sử','History guide')],['read',byId('listen').title]]) {
    byId(id).title = label
    byId(id).setAttribute('aria-label',label)
  }
  pairLabels()
  controls()
  hint()
  guide()
}
const key = 'v-bridge.pages.language'
byId('lang').onclick = () => {
  language(choose('en','vi'))
  try { localStorage.setItem(key, root.lang) } catch {}
}
let locale = 'vi'
try { if (localStorage.getItem(key) === 'en') locale = 'en' } catch {}
language(locale)
start(phase)

// A translucent arc in the upper right, matching the desktop talk view.
function drawVoiceArt() {
  const ctx = byId('arc').getContext('2d')
  if (!ctx) return
  let seed = 929
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  function glow(g, x, y, r, color, strength) {
    const gradient = g.createRadialGradient(x,y,0,x,y,r)
    gradient.addColorStop(0,color)
    gradient.addColorStop(1,color + '00')
    g.globalAlpha = strength
    g.fillStyle = gradient
    g.fillRect(x-r,y-r,2*r,2*r)
  }
  ctx.globalCompositeOperation = 'lighter'
  glow(ctx,1000,255,512,'#742d96',.29)
  glow(ctx,1160,444,327,'#9c2acc',.23)
  const gradient = ctx.createLinearGradient(0,45,0,620)
  ;['#ad56ff00','#b452fe','#ffa282','#e66bff','#bb6dff','#7645f4'].forEach((color,i) =>
    gradient.addColorStop(i/5,color))
  ctx.strokeStyle = gradient
  function line(shift, bend, width, opacity) {
    ctx.globalAlpha = opacity
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(818+shift,38)
    ctx.bezierCurveTo(849+shift,273,992+shift*.7,445+bend,1350,575+bend)
    ctx.stroke()
  }
  ctx.filter = 'blur(38px)'
  line(8,0,93,.58)
  ctx.filter = 'blur(14px)'
  line(2,0,24,.72)
  line(62,-28,44,.19)
  ctx.filter = 'blur(3px)'
  line(0,0,7,.77)
  ctx.filter = 'none'
  line(0,0,4,.98)
  line(0,0,2,.99)
  line(49,-29,2,.37)
  line(87,-51,3,.28)
  line(110,-32,1.3,.46)
  line(8,-109,2,.27)
  glow(ctx,905,272,106,'#ff702d',.42)
  glow(ctx,1185,499,84,'#ff6336',.4)
  for (let j = 0; j < 300; j++) {
    ctx.globalAlpha = random()*.52
    ctx.fillStyle = '#edbaff'
    ctx.fillRect(780 + random()*500, random()*626, 1.4, 1.4)
  }
  // Stars and distant ridges stay fixed while the sky drifts.
  const field = byId('field').getContext('2d')
  if (!field) return
  for (let k = 0; k < 2650; k++) {
    const x = random()*2560, y = random()*1180
    const size = .65 + random()**7*2.5
    if (x < 1150 && y < 880 && random() < .82) continue
    field.globalAlpha = random()*.7
    field.fillStyle = '#dbeaff'
    field.fillRect(x,y,size,size)
    if (size>3) glow(field,x,y,11,'#809fff',.58)
  }
  field.globalAlpha = 1
  const ridges = [
    [951,1004,1095,1042,1086,946,1044,1014,971,1094,1026,976,860],
    [1001,1101,1140,1092,1161,1060,1105,1024,1096,1130,1051,1017,920],
    [1057,1125,1170,1190,1140,1200,1133,1167,1144,1191,1120,1135,1036],
    [1114,1170,1207,1276,1234,1280,1188,1254,1298,1240,1228,1178,1141]
  ]
  ridges.forEach((points, i) => {
    const heights = new Float32Array(2561)
    for (const scale of [90, 38, 19, 9, 4, 2]) {
      let start = 0
      for (let x = 0; x < 2560; x += scale) {
        const end = (random()-.5)*scale**.84
        for (let j = 0; j < scale && x+j < 2560; j++) {
          heights[x+j] += start+(end-start)*j/scale
        }
        start = end
      }
    }
    field.fillStyle = ['#151b3cc9','#101732','#0b1026','#080b1b'][i]
    field.beginPath()
    field.moveTo(0,1320)
    for (let x = 0; x < 2560; x++) {
      const a = x*12/2560, n = Math.floor(a)
      field.lineTo(x,points[n]+(points[n+1]-points[n])*(a-n)+heights[x])
    }
    field.lineTo(2560,1320)
    field.fill()
  })
}
drawVoiceArt()
for (let n = 0; n < 41; n++) {
  const bar = document.createElement('i')
  const envelope = Math.exp(-(((n-20)/11)**2))
  bar.style.height = (12 + 78 * envelope * (.25 + .75*Math.cos(n*.51)**2)) + '%'
  bar.style.animationDelay = -(n * .068) + 's'
  byId('meter').append(bar)
}

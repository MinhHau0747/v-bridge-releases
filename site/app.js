const byId = id => document.getElementById(id)
const root = document.documentElement
const phrases = [...document.querySelectorAll('[data-en]')]
phrases.forEach(node => { node.dataset.vi = node.textContent })
const choose = (vi, en) => root.lang === 'vi' ? vi : en
const samples = [
  [
    ['Tôi sẽ gửi báo cáo vào chiều nay.', 'I’ll send the report this afternoon.', 'Ich schicke den Bericht heute Nachmittag.'],
    ['Mình cùng xem lại bản thiết kế nhé.', 'Let’s review the design together.', 'Gehen wir den Entwurf gemeinsam durch.'],
    ['Hẹn gặp lại vào sáng mai nhé!', 'See you tomorrow morning!', 'Bis morgen früh!']
  ],
  [
    ['Bạn gửi cho tôi đường dẫn được không?', 'Could you send me the link?', 'Könnten Sie mir den Link schicken?'],
    ['Anh có thể chia sẻ màn hình không?', 'Could you share your screen?', 'Können Sie Ihren Bildschirm teilen?'],
    ['Cảm ơn bạn đã cập nhật!', 'Thanks for the update!', 'Danke für die Rückmeldung!']
  ]
]
let pair = 'en'
let incoming = false
let index = 0
let playing
const synth = window.speechSynthesis
const note = byId('note')
function hint() {
  note.textContent = choose('Mô phỏng bằng câu mẫu · Không thu âm', 'Sample conversation · No recording')
}
function stop() {
  if (playing) {
    playing = null
    synth.cancel()
  }
  byId('demo').classList.remove('speaking')
}
function conversation() {
  stop()
  hint()
  const from = incoming ? pair : 'vi'
  const to = incoming ? 'vi' : pair
  const sample = samples[Number(incoming)][index]
  const text = lang => sample[{vi:0, en:1, de:2}[lang]]
  byId('from').className = 'flag ' + from
  byId('to').className = 'flag ' + to
  byId('source').lang = from
  byId('target').lang = to
  byId('source').textContent = text(from)
  byId('target').textContent = text(to)
  byId('fromLabel').textContent = incoming ? choose('Họ nói', 'They say') : choose('Bạn nói', 'You say')
  byId('toLabel').textContent = incoming ? choose('Bạn nghe', 'You hear') : choose('Họ nghe', 'They hear')
  byId('headline').textContent = pair === 'en' ? choose('Họ nghe tiếng Anh.', 'They hear English.') : choose('Họ nghe tiếng Đức.', 'They hear German.')
  for (const lang of ['en', 'de']) byId(lang).setAttribute('aria-pressed', pair === lang)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    byId('target').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}], 330)
  }
}
for (const lang of ['en', 'de']) byId(lang).onclick = () => {
  pair = lang
  conversation()
}
byId('swap').onclick = () => {
  incoming = !incoming
  conversation()
}
byId('listen').onclick = () => {
  if (playing) { stop(); hint(); return }
  const line = byId('target')
  const voice = synth?.getVoices().find(v => v.localService && v.lang.split(/[-_]/)[0] === line.lang)
  const unavailable = () => {
    note.textContent = choose('Không có giọng đọc cục bộ phù hợp trên thiết bị này.', 'No matching local voice on this device.')
  }
  if (!voice) return unavailable()
  const speech = new SpeechSynthesisUtterance(line.textContent)
  speech.lang = voice.lang
  speech.voice = voice
  playing = speech
  byId('demo').classList.add('speaking')
  note.textContent = choose('Đang phát giọng mẫu trên thiết bị', 'Playing a voice from this device')
  speech.onend = speech.onerror = event => {
    if (playing !== speech) return
    playing = null
    byId('demo').classList.remove('speaking')
    if (event.type === 'error') unavailable()
    else hint()
  }
  synth.speak(speech)
}
synth?.getVoices()
window.addEventListener('pagehide', stop)

const demo = byId('demo')
const talk = byId('talk')
function press() {
  stop()
  demo.classList.add('active')
  note.textContent = choose('Thả để xem câu mẫu tiếp theo', 'Release for the next example')
}
function release() {
  if (!demo.classList.contains('active')) return
  demo.classList.remove('active')
  index = (index + 1) % samples[Number(incoming)].length
  conversation()
}
function cancel() {
  demo.classList.remove('active')
  hint()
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
  if (demo.getBoundingClientRect().bottom > 0) press()
})
window.addEventListener('keyup', e => { if (e.code === 'KeyT') release() })

const steps = [...byId('steps').children]
const shots = [
  ['get-started-580.png','5.8.0'], ['speak-575.png','5.7.5'],
  ['two-way-575.png','5.7.5'], ['history-dark.png','5.7.6']
]
let step = 0
function guide() {
  const [path, version] = shots[step]
  const title = steps[step].querySelector('strong').textContent
  steps.forEach((button, i) => button.setAttribute('aria-pressed', i === step))
  byId('shot').src = path
  byId('shot').alt = 'V-Bridge · ' + title
  byId('caption').textContent = 'V-Bridge ' + version + ' · ' + title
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
  conversation()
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

// Render the artwork once, then let the compositor move it without a frame loop.
function drawVoiceArt() {
  const ring = byId('halo')
  const ctx = ring.getContext('2d')
  if (!ctx) return
  const turn = Math.PI * 2
  const { sin, cos } = Math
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
  // A luminous, twisted ribbon around a dark core.
  ctx.translate(600,600)
  ctx.globalCompositeOperation = 'lighter'
  const color = ctx.createConicGradient(0,0,0)
  const spectrum = ['#b461ff','#715bff','#4ebeff','#41e4fd','#547aff','#985dff','#ff97cb','#ec82ff','#b461ff']
  spectrum.forEach((hex,i) => color.addColorStop(i/8,hex))
  const radius = (a,t) => 377 + 17*sin(4*a+1) + 11*sin(7*a) +
    54*cos(3*a + 2.1*t) + 28*sin(5*a - t) + 19*sin(2*a + 4*t)
  for (let i = 0; i < 80; i++) {
    const a = turn*i/80
    const r = radius(a,.3)
    glow(ctx,cos(a)*r,sin(a)*r,162,spectrum[Math.round(i/10)],.069)
  }
  ctx.strokeStyle = color
  for (let band = 0; band < 3; band++) {
    for (let n = 0; n < 45; n++) {
      const t = n/44
      ctx.beginPath()
      for (let k = 0; k <= 480; k++) {
        const a = turn*k/480
        const r = radius(a,t + band*1.34) + (band-1)*8
        ctx.lineTo(cos(a)*r,sin(a)*r)
      }
      ctx.closePath()
      ctx.globalAlpha = (n === 0 ? .86 : .1 + .21*t*t)*(band === 0 ? 1 : .67)
      ctx.lineWidth = n === 0 ? 3.2 : 1.35
      ctx.stroke()
    }
  }
  // Scatter fine points near the wave. Use a fixed seed for stable previews.
  ctx.fillStyle = color
  for (let i = 0; i < 15200; i++) {
    const a = random()*turn
    const r = radius(a,random()*4) + (random()-.5)*random()*225
    const size = .7 + random()**4*3
    ctx.globalAlpha = .16+random()*.78
    ctx.fillRect(cos(a)*r,sin(a)*r,size,size)
  }
  for (const a of [.2,1.42,2.55,3.29,4.86,5.56]) {
    const r = radius(a,0)-8
    const x = cos(a)*r, y = sin(a)*r
    glow(ctx,x,y,72,spectrum[Math.round(a/turn*8)],.67)
    glow(ctx,x,y,25,'#e6f5ff',.63)
    glow(ctx,x,y,9,'#ffffff',1)
  }

  // A quiet sound field behind the controls.
  const field = byId('field').getContext('2d')
  if (!field) return
  field.globalCompositeOperation = 'lighter'
  for (let k = 0; k < 1150; k++) {
    const x = random()*2560, y = random()*1320
    const size = .7 + random()**6*2.1
    if (x < 1150 && y < 880 && random() < .85) continue
    field.globalAlpha = random()*.67
    field.fillStyle = '#b7bfff'
    field.fillRect(x,y,size,size)
    if (size>2.6) glow(field,x,y,8,'#788dff',.55)
  }
  const sweep = field.createLinearGradient(0,0,2560,0)
  ;['#9861fe','#5734b8','#b074ff','#427dff','#24cdff','#a46cff','#f087ce'].forEach((c,i) => sweep.addColorStop(i/6,c))
  field.fillStyle = sweep
  field.strokeStyle = sweep
  for (let n = 0; n < 90; n++) {
    const t = n/90
    field.beginPath()
    for (let x = 0; x <= 2560; x += 5) {
      const y = 1115 - x*.15 + 74*sin(x*.004 + t*2.7) + 80*t +
        66*cos(x*.006-t*3) - 310*Math.exp(-(((x-1810)/490)**2)) +
        173*Math.exp(-(((x-754)/458)**2)) + 21*sin(x*.008+t*5)
      field.lineTo(x,y)
      field.globalAlpha = (.045 + .49*(1-t)**3) * (.28 + .72*Math.min(1,(x/1550)**4))
      field.fillRect(x,y,1.8,1.8)
    }
    if (n%3 === 0) {
      field.globalAlpha = .09*(1-t)
      field.lineWidth = 1.4
      field.stroke()
    }
  }
}
drawVoiceArt()

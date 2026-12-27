const byId = id => document.getElementById(id)
const root = document.documentElement
const phrases = [...document.querySelectorAll('[data-en]')]
phrases.forEach(node => { node.dataset.vi = node.textContent })
const choose = (vi, en) => root.lang === 'vi' ? vi : en
const samples = [
  [
    ['Tôi sẽ gửi báo cáo trước ba giờ chiều.', 'I’ll send the report by 3 PM.', 'Ich schicke den Bericht bis 15 Uhr.'],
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
  byId('state').textContent = choose('Sẵn sàng','Ready')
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
  byId('from').textContent = from.toUpperCase()
  byId('to').textContent = to.toUpperCase()
  byId('direction').textContent = from.toUpperCase() + ' → ' + to.toUpperCase()
  byId('source').lang = from
  byId('target').lang = to
  byId('source').textContent = text(from)
  byId('target').textContent = text(to)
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
    hint()
    note.textContent = choose('Không có giọng đọc cục bộ phù hợp trên thiết bị này.', 'No matching local voice on this device.')
  }
  if (!voice) return unavailable()
  const speech = new SpeechSynthesisUtterance(line.textContent)
  byId('state').textContent = choose('Đang phát','Playing')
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
  byId('state').textContent = choose('Đang nghe · Mô phỏng', 'Listening · Demo')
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
byId('read').onclick = byId('listen').onclick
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
  for (const [id,label] of [['sample', choose('Câu mẫu tiếp theo','Next sample')],['history',choose('Hướng dẫn xem lịch sử','History guide')],['read',byId('listen').title]]) {
    byId(id).title = label
    byId(id).setAttribute('aria-label',label)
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

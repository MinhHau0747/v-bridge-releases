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
  ['get-started-580.png','5.8.0'], ['speak-575-light.png','5.7.5'],
  ['two-way-575-light.png','5.7.5'], ['history.png','5.7.6']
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

// The glass sculpture is decorative. Its motion is independent of audio input.
const bars = [
  [17,22], [47,25], [76,17], [52,7], [88,345], [100,321],
  [68,290], [89,266], [59,254], [38,247], [19,241]
]
bars.forEach(([height,hue], i) => {
  const bar = document.createElement('i')
  bar.style.setProperty('--h', hue)
  bar.style.height = height + '%'
  bar.style.animationDelay = (-.32 * i) + 's'
  byId('sculpture').append(bar)
})
for (let i = 0; i < 36; i++) {
  const path = document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d', 'M0 ' + (175 + 2*i) + ' C180 ' + (35+7*i) + ' 210 ' + (420-5*i) +
    ' 408 226 S700 ' + (65+8*i) + ' 880 ' + (160+4*i))
  byId('ribbons').append(path)
}

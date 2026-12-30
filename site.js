const sample = document.getElementById('screen')
const screens = document.querySelectorAll('[data-screenshot]')
for (const button of screens) {
  button.addEventListener('click', () => {
    for (const other of screens) other.setAttribute('aria-pressed', String(other === button))
    sample.alt = button.querySelector('b').textContent + ' screen with sample data'
    sample.src = 'assets/screenshot_' + button.dataset.screenshot + '.png'
    if (matchMedia('(max-width:850px)').matches) {
      document.getElementById('showcase').scrollIntoView({block:'center'})
    }
  })
}

function openLinkedAnswer() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.tagName === 'DETAILS') target.open = true
}
addEventListener('hashchange',openLinkedAnswer)
openLinkedAnswer()

async function showRelease() {
  const res = await fetch('/latest/update.json', {cache:'no-cache'})
  if (!res.ok) return
  const info = await res.json()
  if (info.packageName !== 'com.zenith.focus' || !Number.isSafeInteger(info.versionCode) ||
      info.versionCode < 42 || !/^\d+\.\d+\.\d+$/.test(info.versionName) ||
      !Number.isSafeInteger(info.apk?.sizeBytes) || info.apk.sizeBytes <= 0) return

  document.getElementById('pending')?.remove()
  document.getElementById('phase').textContent = 'Stable release'
  document.getElementById('next-version').textContent = 'v' + info.versionName
  for (const el of document.querySelectorAll('[data-version]')) el.textContent = 'v' + info.versionName
  document.getElementById('build').textContent = info.versionCode
  document.querySelector('[data-size]').textContent = '· ' + (info.apk.sizeBytes / 1048576).toFixed(1) + ' MB'
  if (Array.isArray(info.releaseNotes) && info.releaseNotes.length) {
    const items = info.releaseNotes.map(note => {
      const item = document.createElement('li')
      item.textContent = note
      return item
    })
    document.getElementById('notes').replaceChildren(...items)
  }
}
// The stable download works without JavaScript, local storage or a metadata request.
showRelease().catch(() => {})

// The lightbox: any .shot opens big; the arrows (or the arrow keys) step through, Esc, the cross or a click
// beside the picture closes it.
const shots = [...document.querySelectorAll('.shot')]
const box = document.querySelector('.lightbox')
if (box) {
  const img = box.querySelector('img'), cap = box.querySelector('figcaption')
  let at = 0
  const show = i => {
    at = (i + shots.length) % shots.length
    img.src = shots[at].href
    img.alt = shots[at].querySelector('img').alt
    cap.textContent = shots[at].dataset.caption
  }
  shots.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return      // a new tab, as asked
    e.preventDefault(); show(i); box.showModal()
  }))
  box.querySelector('.lb-prev').onclick = () => show(at - 1)
  box.querySelector('.lb-next').onclick = () => show(at + 1)
  box.querySelector('.lb-close').onclick = () => box.close()
  box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close() })
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1)
    if (e.key === 'ArrowRight') show(at + 1)
  })
}

// Someone who asks for less motion gets the video's poster, and its play button.
const still = matchMedia('(prefers-reduced-motion: reduce)')
const calm = () => document.querySelectorAll('video[autoplay]').forEach(v => {
  if (still.matches) { v.removeAttribute('autoplay'); v.pause(); v.load() }
})
calm()
still.addEventListener('change', calm)

// One clip at a time: starting one stops the others.
const clips = [...document.querySelectorAll('audio')]
clips.forEach(a => a.addEventListener('play', () => clips.forEach(b => { if (b !== a) b.pause() })))

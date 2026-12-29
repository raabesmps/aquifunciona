/**
 * Único script das páginas de recrutadores: move o gato conforme a rolagem e
 * carrega os vídeos só quando chegam perto. Sem ele, a página fica completa,
 * com o gato parado e a primeira imagem de cada projeto.
 */
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const pause = document.querySelector<HTMLInputElement>('#pause-motion')
const still = () => !motion.matches || pause?.checked === true

function followScroll(cat: HTMLElement, hero: HTMLElement, sea: HTMLElement) {
  const top = 72
  let y = -100
  let speed = 0
  let frame = 0
  let last = 0
  let landedUntil = 0

  const goal = () => {
    const start = hero.offsetHeight * 0.6
    const end = Math.max(start + 1, document.documentElement.scrollHeight - innerHeight)
    const progress = Math.min(1, Math.max(0, (scrollY - start) / (end - start)))
    return top + progress * (innerHeight - top - cat.offsetHeight - 24)
  }

  const place = (state: string) => {
    cat.dataset.state = state
    cat.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    cat.style.setProperty('--thread', `${Math.max(0, y).toFixed(1)}px`)
  }

  const tick = (now: number) => {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016
    last = now
    frame = 0

    const atSea = sea.getBoundingClientRect().top < innerHeight * 0.55
    sea.classList.toggle('arrived', atSea)
    if (scrollY < hero.offsetHeight * 0.6 || atSea) {
      // fora de cena: na próxima vez ele cai de cima de novo
      y = -100
      speed = 0
      last = 0
      place('hidden')
      return
    }

    const target = goal()
    const gap = target - y
    let state = 'hang'
    if (still()) {
      y = target
    } else if (gap > 36 || speed > 0) {
      state = 'fall'
      speed = Math.min(1500, speed + 2400 * dt)
      y += speed * dt
      if (y >= target) {
        y = target
        speed = 0
        state = 'land'
        landedUntil = now + 260
      }
    } else if (Math.abs(gap) > 1) {
      state = 'climb'
      y += Math.sign(gap) * Math.min(Math.abs(gap), Math.max(60, Math.abs(gap) * 6) * dt)
    } else {
      y = target
      if (now < landedUntil) state = 'land'
    }
    place(state)
    if (state === 'hang') last = 0
    else schedule()
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  schedule()
}

function lazyVideo(screen: HTMLElement) {
  const poster = screen.querySelector('img')
  const button = screen.querySelector('button')
  if (!poster || !button) return
  let video: HTMLVideoElement | undefined
  let visible = false
  let chosen: boolean | undefined // o que a pessoa pediu no botão vence o automático

  const load = () => {
    if (video) return video
    video = document.createElement('video')
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto', poster: poster.src })
    video.width = poster.width
    video.height = poster.height
    video.setAttribute('aria-label', poster.alt)
    for (const type of ['webm', 'mp4'] as const) {
      const source = document.createElement('source')
      source.src = screen.dataset[type] ?? ''
      source.type = `video/${type}`
      video.append(source)
    }
    video.addEventListener('play', label)
    video.addEventListener('pause', label)
    poster.replaceWith(video)
    return video
  }

  const label = () => {
    const playing = video ? !video.paused : false
    button.setAttribute('aria-label', (playing ? button.dataset.pause : button.dataset.play) ?? '')
    screen.dataset.playing = String(playing)
  }

  const sync = () => {
    const wanted = visible && (chosen ?? !still())
    if (wanted) void load().play().catch(label)
    else video?.pause()
  }

  button.hidden = false
  button.addEventListener('click', () => {
    chosen = load().paused
    visible = true
    sync()
  })
  new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false
      sync()
    },
    { threshold: 0.35 },
  ).observe(screen)
  pause?.addEventListener('change', () => {
    chosen = undefined
    sync()
  })
}

// o que está fora da tela não anima: poupa o processador do celular
const stage = new IntersectionObserver((entries) => {
  for (const entry of entries) entry.target.classList.toggle('offstage', !entry.isIntersecting)
})
document.querySelectorAll('.portrait, .shelf, .night-sea').forEach((element) => stage.observe(element))

const cat = document.querySelector<HTMLElement>('.climber')
const hero = document.querySelector<HTMLElement>('.hero')
const sea = document.querySelector<HTMLElement>('.night-sea')
if (cat && hero && sea) followScroll(cat, hero, sea)
document.querySelectorAll<HTMLElement>('[data-webm]').forEach(lazyVideo)

export {}

/**
 * Único script das páginas de recrutadores além do tema: leva o gato de bloco
 * em bloco conforme a rolagem e carrega os vídeos só quando chegam perto. Sem ele, a página fica completa,
 * com o gato parado e a primeira imagem de cada projeto.
 */
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const pause = document.querySelector<HTMLInputElement>('#pause-motion')
const still = () => !motion.matches || pause?.checked === true

function hopper(cat: HTMLElement, perches: HTMLElement[]) {
  const home = perches[0]!
  const bubble = cat.querySelector<HTMLElement>('.bubble')
  let current = home
  let jump: Animation | undefined
  let timer = 0

  /** Deslocamento do poleiro até a casa dele, onde o gato está no HTML. */
  const offset = (perch: HTMLElement) => {
    const from = home.getBoundingClientRect()
    const to = perch.getBoundingClientRect()
    return { x: to.right - from.right, y: to.bottom - from.bottom }
  }
  const translate = ({ x, y }: { x: number; y: number }) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`

  const speak = () => {
    if (!bubble) return
    const line = current.dataset.line ?? ''
    bubble.textContent = line
    bubble.hidden = !line || still() || cat.dataset.state !== 'sit'
    // o balão ocupa só o que sobra do poleiro, ao lado do gato
    bubble.style.maxWidth = `${current.clientWidth - cat.offsetWidth - 10}px`
  }

  const settle = () => {
    cat.style.transform = translate(offset(current))
    cat.dataset.state = 'sit'
    cat.dataset.perch = current.dataset.perch ?? ''
    speak()
  }

  const goTo = (next: HTMLElement) => {
    const to = offset(next)
    const from = offset(current)
    // vindo de longe, entra pela borda da tela em vez de atravessar a página
    const far = innerHeight * 0.6
    if (Math.abs(to.y - from.y) > far) from.y = to.y - Math.sign(to.y - from.y) * far
    current = next
    cat.dataset.state = 'jump'
    cat.dataset.perch = next.dataset.perch ?? ''
    if (bubble) bubble.hidden = true
    cat.style.transform = translate(to)
    const peak = { x: (from.x + to.x) / 2 - 24, y: Math.min(from.y, to.y) - 60 }
    jump = cat.animate([{ transform: translate(from) }, { transform: translate(peak) }, { transform: translate(to) }], {
      duration: 520,
      easing: 'cubic-bezier(.4, 0, .3, 1)',
    })
    jump.onfinish = () => {
      jump = undefined
      settle()
      choose()
    }
  }

  /** Vai para o bloco que a pessoa está lendo: o último poleiro já no alto da tela. */
  const choose = () => {
    if (still() || jump) return
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4
    const next =
      scrollY <= 40
        ? home
        : perches
            .filter((perch) => {
              const box = perch.getBoundingClientRect()
              return box.top >= 0 && box.bottom <= innerHeight * (atEnd ? 1 : 0.65)
            })
            .at(-1)
    if (next && next !== current) goTo(next)
  }

  addEventListener(
    'scroll',
    () => {
      clearTimeout(timer)
      timer = window.setTimeout(choose, 90)
    },
    { passive: true },
  )
  // a página muda de altura (detalhes abertos, fonte, janela): reassenta sem pular
  new ResizeObserver(() => {
    if (!jump) settle()
  }).observe(document.body)
  pause?.addEventListener('change', () => {
    if (pause.checked) jump?.finish()
    speak()
    choose()
  })
  motion.addEventListener('change', () => {
    if (still()) {
      current = home
      settle()
    } else choose()
  })
  settle()
  choose()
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

const cat = document.querySelector<HTMLElement>('.cat-hopper')
const perches = [...document.querySelectorAll<HTMLElement>('.perch')]
if (cat && perches.length) hopper(cat, perches)
// vídeo fica fora do caminho crítico: só depois de a página terminar de carregar
const videos = () => document.querySelectorAll<HTMLElement>('[data-webm]').forEach(lazyVideo)
if (document.readyState === 'complete') videos()
else addEventListener('load', videos, { once: true })

export {}

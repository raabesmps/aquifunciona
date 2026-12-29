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
  const body = cat.querySelector<HTMLElement>('.body')!
  const shadow = cat.querySelector<HTMLElement>('.shadow')!
  const bubble = cat.querySelector<HTMLElement>('.bubble')!
  let current = home
  let jumping: Animation[] = []
  let phases: number[] = []
  let timer = 0

  const spot = (perch: HTMLElement) => perch.querySelector<HTMLElement>('.spot')!.getBoundingClientRect()

  /** Deslocamento do ponto de pouso até a casa do gato, onde ele está no HTML. */
  const offset = (perch: HTMLElement) => {
    const from = spot(home)
    const to = spot(perch)
    return { x: to.left - from.left, y: to.top - from.top }
  }
  const translate = ({ x, y }: { x: number; y: number }) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`

  /** O balão abre para o lado oposto ao do pouso, no espaço que sobra. */
  const speak = () => {
    const perch = current.getBoundingClientRect()
    const at = spot(current).left
    const side = at > perch.left + perch.width / 2 ? 'left' : 'right'
    cat.dataset.side = side
    const room = (side === 'left' ? at - perch.left : perch.right - at) - cat.offsetWidth / 2 - 10
    bubble.style.maxWidth = `${Math.max(0, room)}px`
    bubble.textContent = current.dataset.line ?? ''
    bubble.hidden = !current.dataset.line || still() || cat.dataset.state !== 'sit'
  }

  const settle = () => {
    for (const phase of phases) clearTimeout(phase)
    jumping = []
    cat.style.transform = translate(offset(current))
    cat.dataset.state = 'sit'
    cat.dataset.perch = current.dataset.perch ?? ''
    speak()
  }

  /** Agacha, estica no ar girando para o lado do pulo, e amassa no pouso. */
  const goTo = (next: HTMLElement) => {
    const to = offset(next)
    const from = offset(current)
    // vindo de longe, entra pela borda da tela em vez de atravessar a página
    const far = innerHeight * 0.6
    if (Math.abs(to.y - from.y) > far) from.y = to.y - Math.sign(to.y - from.y) * far
    const turn = to.x >= from.x ? 1 : -1
    const height = Math.min(130, 60 + Math.abs(to.y - from.y) * 0.2 + Math.abs(to.x - from.x) * 0.15)
    const duration = 760
    current = next
    cat.dataset.state = 'crouch'
    cat.dataset.perch = next.dataset.perch ?? ''
    cat.style.setProperty('--turn', String(turn))
    bubble.hidden = true
    cat.style.transform = translate(to)

    const fly = (up: number, tilt: number, x: number, y: number) =>
      `translateY(${(-height * up).toFixed(1)}px) rotate(${tilt * turn}deg) scale(${x}, ${y})`
    jumping = [
      // o chão: parado no agachamento e no pouso, avançando durante o voo
      cat.animate(
        [
          { transform: translate(from), offset: 0 },
          { transform: translate(from), offset: 0.18 },
          { transform: translate(to), offset: 0.82 },
          { transform: translate(to), offset: 1 },
        ],
        duration,
      ),
      body.animate(
        [
          { transform: fly(0, 0, 1, 1), offset: 0 },
          { transform: fly(0, 0, 1.22, 0.7), offset: 0.18 },
          { transform: fly(0.75, -18, 0.82, 1.22), offset: 0.34 },
          { transform: fly(1, 0, 0.94, 1.1), offset: 0.5 },
          { transform: fly(0.7, 18, 0.9, 1.14), offset: 0.66 },
          { transform: fly(0, 0, 1.26, 0.68), offset: 0.82 },
          { transform: fly(0, 0, 0.94, 1.08), offset: 0.92 },
          { transform: fly(0, 0, 1, 1), offset: 1 },
        ],
        duration,
      ),
      shadow.animate(
        [
          { scale: '1', opacity: 0.3, offset: 0 },
          { scale: '1.2', opacity: 0.36, offset: 0.18 },
          { scale: '0.5', opacity: 0.12, offset: 0.5 },
          { scale: '1.4', opacity: 0.42, offset: 0.82 },
          { scale: '1', opacity: 0.3, offset: 1 },
        ],
        duration,
      ),
    ]
    phases = [
      window.setTimeout(() => (cat.dataset.state = 'jump'), duration * 0.18),
      window.setTimeout(() => (cat.dataset.state = 'land'), duration * 0.82),
    ]
    jumping[0]!.onfinish = () => {
      settle()
      choose()
    }
  }

  /** Vai para o bloco que a pessoa está lendo: o último pouso já no alto da tela. */
  const choose = () => {
    if (still() || jumping.length) return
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
    if (!jumping.length) settle()
  }).observe(document.body)
  pause?.addEventListener('change', () => {
    if (pause.checked) for (const animation of jumping) animation.finish()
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

/**
 * Único script das páginas de recrutadores além do tema: leva o gato de bloco
 * em bloco conforme a rolagem e carrega os vídeos só quando chegam perto. Sem ele, a página fica completa,
 * com o gato parado e a primeira imagem de cada projeto.
 */
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const pause = document.querySelector<HTMLInputElement>('#pause-motion')
const still = () => !motion.matches || pause?.checked === true

type Act = 'lick' | 'yarn' | 'roll' | 'stretch'

/** O que ele faz quando fica parado, por bloco. No celular, só os dois primeiros. */
const repertoire: Record<string, Act[]> = {
  hero: ['yarn', 'stretch', 'lick'],
  projects: ['yarn', 'lick'],
  experience: ['lick', 'stretch'],
  stack: ['stretch', 'yarn'],
  education: ['stretch', 'lick'],
  contact: ['roll', 'lick', 'yarn'],
}
const lasts: Record<Act, number> = { lick: 2800, yarn: 3600, roll: 4000, stretch: 2600 }

function hopper(cat: HTMLElement, perches: HTMLElement[]) {
  const home = perches[0]!
  const part = (selector: string) => cat.querySelector<HTMLElement>(selector)!
  const body = part('.body')
  const shadow = part('.shadow')
  const bubble = part('.bubble')
  const header = document.querySelector<HTMLElement>('.site-header')
  const narrow = matchMedia('(max-width: 46rem)')
  let current = home
  let jumping: Animation[] = []
  let phases: number[] = []
  let timer = 0
  let idle = 0
  let turns = 0

  const spot = (perch: HTMLElement) => perch.querySelector<HTMLElement>('.spot')!.getBoundingClientRect()

  /** Deslocamento do ponto de pouso até a casa do gato, onde ele está no HTML. */
  const offset = (perch: HTMLElement) => {
    const from = spot(home)
    const to = spot(perch)
    return { x: to.left - from.left, y: to.top - from.top }
  }
  const translate = ({ x, y }: { x: number; y: number }) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`

  /** O balão (e o novelo) ficam do lado oposto ao do pouso, onde sobra espaço. */
  const aim = () => {
    const perch = current.getBoundingClientRect()
    const at = spot(current).left
    const side = at > perch.left + perch.width / 2 ? 'left' : 'right'
    cat.dataset.side = side
    const room = (side === 'left' ? at - perch.left : perch.right - at) - cat.offsetWidth / 2 - 10
    bubble.style.maxWidth = `${Math.max(0, room)}px`
  }

  const rest = () => {
    clearTimeout(idle)
    cat.dataset.act = 'idle'
  }

  /** Um comportamento de cada vez, com intervalo que varia. */
  const play = (delay: number) => {
    idle = window.setTimeout(() => {
      if (still()) return
      const all = repertoire[current.dataset.perch ?? ''] ?? ['lick']
      const acts = narrow.matches ? all.slice(0, 2) : all
      const act = acts[turns++ % acts.length]!
      bubble.hidden = true
      cat.dataset.act = act
      idle = window.setTimeout(() => {
        cat.dataset.act = 'idle'
        play(3000 + Math.random() * 4000)
      }, lasts[act])
    }, delay)
  }

  const settle = () => {
    for (const phase of phases) clearTimeout(phase)
    jumping = []
    rest()
    turns = 0
    cat.style.transform = translate(offset(current))
    cat.dataset.state = 'sit'
    cat.dataset.perch = current.dataset.perch ?? ''
    aim()
    bubble.textContent = current.dataset.line ?? ''
    bubble.hidden = !current.dataset.line || still()
    // o balão fica um tempo à vista antes de ele começar a brincar
    if (!still()) play(current.dataset.line ? 4500 : 1500)
  }

  /** Abaixa e rebola, estica no ar na direção do voo, alcança o pouso e amassa. */
  const goTo = (next: HTMLElement) => {
    const to = offset(next)
    const from = offset(current)
    // vindo de longe, entra pela borda da tela em vez de atravessar a página
    const far = innerHeight * 0.6
    if (Math.abs(to.y - from.y) > far) from.y = to.y - Math.sign(to.y - from.y) * far
    const turn = to.x >= from.x ? 1 : -1
    const height = Math.min(140, 64 + Math.abs(to.y - from.y) * 0.2 + Math.abs(to.x - from.x) * 0.15)
    const duration = 1100
    rest()
    current = next
    cat.dataset.state = 'crouch'
    cat.dataset.perch = next.dataset.perch ?? ''
    cat.style.setProperty('--turn', String(turn))
    bubble.hidden = true
    cat.style.transform = translate(to)

    const rise = 'cubic-bezier(0.2, 0.7, 0.4, 1)'
    const fall = 'cubic-bezier(0.55, 0, 0.8, 0.4)'
    const soft = 'ease-in-out'
    const pose = (offset: number, up: number, tilt: number, x: number, y: number, easing = soft, nudge = 0) => ({
      offset,
      easing,
      transform: `translate(${nudge * turn}px, ${(-height * up).toFixed(1)}px) rotate(${tilt * turn}deg) scale(${x}, ${y})`,
    })
    const limb = (selector: string, frames: [number, number][]) =>
      part(selector).animate(
        frames.map(([offset, deg]) => ({ offset, rotate: `${deg}deg`, easing: soft })),
        duration,
      )

    jumping = [
      // o chão: parado enquanto ele se prepara e pousa, avançando durante o voo
      cat.animate(
        [
          { transform: translate(from), offset: 0 },
          { transform: translate(from), offset: 0.28, easing: 'cubic-bezier(0.3, 0.2, 0.6, 0.9)' },
          { transform: translate(to), offset: 0.76 },
          { transform: translate(to), offset: 1 },
        ],
        duration,
      ),
      body.animate(
        [
          pose(0, 0, 0, 1, 1),
          pose(0.1, 0, 0, 1.12, 0.8),
          pose(0.16, 0, -5, 1.15, 0.77, soft, -3),
          pose(0.22, 0, 5, 1.15, 0.77, soft, 3),
          pose(0.28, 0, 0, 1.2, 0.7, rise),
          pose(0.4, 0.72, -24, 0.88, 1.14, rise),
          pose(0.52, 1, 0, 1.1, 0.94, fall),
          pose(0.66, 0.6, 24, 0.95, 1.08, fall),
          pose(0.76, 0, 4, 1.25, 0.7),
          pose(0.86, 0.07, 0, 0.94, 1.09),
          pose(0.93, 0, 0, 1.05, 0.96),
          pose(1, 0, 0, 1, 1),
        ],
        duration,
      ),
      shadow.animate(
        [
          { scale: '1', opacity: 0.3, offset: 0 },
          { scale: '1.2', opacity: 0.36, offset: 0.24 },
          { scale: '0.45', opacity: 0.1, offset: 0.52 },
          { scale: '1.45', opacity: 0.45, offset: 0.78 },
          { scale: '1', opacity: 0.3, offset: 1 },
        ],
        duration,
      ),
      // o rabo vem atrás, com atraso e um repique
      limb('.side-tail', [[0, 0], [0.22, -12], [0.42, 30], [0.6, -8], [0.76, -34], [0.88, 16], [1, 0]]),
      // as patas da frente esticam no voo e descem para alcançar o pouso
      limb('.side-paws', [[0, 8], [0.28, 14], [0.44, -30], [0.6, -12], [0.72, 22], [1, 0]]),
      limb('.side-hind', [[0, -8], [0.28, -16], [0.46, 32], [0.64, 6], [0.76, -10], [1, 0]]),
    ]
    phases = [
      window.setTimeout(() => (cat.dataset.state = 'jump'), duration * 0.28),
      window.setTimeout(() => (cat.dataset.state = 'land'), duration * 0.8),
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
              return box.top >= (header?.offsetHeight ?? 0) && box.bottom <= innerHeight * (atEnd ? 1 : 0.65)
            })
            .at(-1)
    if (next && next !== current) goTo(next)
  }

  /** Os olhos acompanham o cursor. */
  let looking = false
  addEventListener(
    'pointermove',
    ({ clientX, clientY }) => {
      if (looking || still() || jumping.length) return
      looking = true
      requestAnimationFrame(() => {
        looking = false
        const at = spot(current)
        const dx = clientX - at.left
        const dy = clientY - (at.top - cat.offsetHeight * 0.6)
        const far = Math.hypot(dx, dy) || 1
        cat.style.setProperty('--gaze-x', `${((dx / far) * 2.6).toFixed(1)}px`)
        cat.style.setProperty('--gaze-y', `${((dy / far) * 2.6).toFixed(1)}px`)
      })
    },
    { passive: true },
  )

  let last = scrollY
  addEventListener(
    'scroll',
    () => {
      // e a rolagem: olha para onde a página está indo
      if (!still()) cat.style.setProperty('--gaze-y', scrollY > last ? '2.4px' : '-2.4px')
      last = scrollY
      clearTimeout(timer)
      timer = window.setTimeout(choose, 90)
    },
    { passive: true },
  )
  // a página muda de altura (detalhes abertos, fonte, janela): reassenta sem pular
  new ResizeObserver(() => {
    if (jumping.length) return
    cat.style.transform = translate(offset(current))
    aim()
  }).observe(document.body)
  pause?.addEventListener('change', () => {
    if (pause.checked) {
      for (const animation of jumping) animation.finish()
      rest()
      bubble.hidden = true
    } else settle()
    choose()
  })
  motion.addEventListener('change', () => {
    if (still()) current = home
    settle()
    choose()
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

// Esc fecha a dica de um ícone, sem tirar a pessoa do lugar na página
addEventListener('keydown', ({ key }) => {
  if (key === 'Escape') document.querySelector<HTMLElement>('.icons button:focus')?.blur()
})
const cat = document.querySelector<HTMLElement>('.cat-hopper')
const perches = [...document.querySelectorAll<HTMLElement>('.perch')]
if (cat && perches.length) hopper(cat, perches)
// vídeo fica fora do caminho crítico: só depois de a página terminar de carregar
const videos = () => document.querySelectorAll<HTMLElement>('[data-webm]').forEach(lazyVideo)
if (document.readyState === 'complete') videos()
else addEventListener('load', videos, { once: true })

export {}

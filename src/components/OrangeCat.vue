<!-- Gato mascote: desenho original em SVG, animado só por CSS (src/style.css). É decorativo. -->
<template>
  <svg class="cat" viewBox="0 0 168 132" width="168" height="132" aria-hidden="true" focusable="false">
    <g class="cat-book">
      <rect x="14" y="108" width="140" height="18" rx="4" fill="#2b3a67" />
      <rect x="22" y="112" width="128" height="10" rx="2" fill="#f7f3e8" />
      <path d="M26 117h112" stroke="#c9c3b0" stroke-width="1.5" />
      <rect x="14" y="122" width="140" height="6" rx="3" fill="#2b3a67" />
      <rect x="36" y="108" width="8" height="20" fill="#f28c28" />
    </g>
    <g class="cat-hop">
      <path class="cat-tail" d="M108 101c24 6 40-8 36-30-2-11 3-19 12-18" fill="none" stroke="#f28c28" stroke-width="13" stroke-linecap="round" />
      <path d="M50 108c-3-30 8-48 34-48s37 18 34 48z" fill="#f28c28" />
      <path d="M70 108c-1-20 4-31 14-31s15 11 14 31z" fill="#ffe9cc" />
      <path d="M113 80l-12 4m15 8l-13 3m-48-15l12 4m-15 8l13 3" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
      <g class="cat-head">
        <path d="M54 36L52 7l23 15zM114 36l2-29-23 15z" fill="#f28c28" />
        <path d="M57 28l-1-14 11 8zM111 28l1-14-11 8z" fill="#ffb9a3" />
        <ellipse cx="84" cy="44" rx="34" ry="28" fill="#f28c28" />
        <path d="M84 17v11m-10-9l2 9m18-9l-2 9" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="84" cy="56" rx="17" ry="12" fill="#ffe9cc" />
        <g class="cat-eyes">
          <circle cx="70" cy="42" r="7.5" fill="#fff" />
          <circle cx="98" cy="42" r="7.5" fill="#fff" />
          <circle cx="71.5" cy="43" r="4.5" fill="#16213e" />
          <circle cx="96.5" cy="43" r="4.5" fill="#16213e" />
          <circle cx="73" cy="41" r="1.5" fill="#fff" />
          <circle cx="98" cy="41" r="1.5" fill="#fff" />
        </g>
        <path d="M80 51h8l-4 4z" fill="#c2453a" />
        <path d="M84 55c-1 5-6 6-9 3m9-3c1 5 6 6 9 3" fill="none" stroke="#16213e" stroke-width="1.8" stroke-linecap="round" />
        <path d="M64 53l-22-3m22 8l-21 4m61-9l22-3m-22 8l21 4" stroke="#c9660f" stroke-width="1.5" stroke-linecap="round" />
      </g>
      <ellipse cx="68" cy="107" rx="11" ry="8" fill="#ffe9cc" />
      <ellipse class="cat-paw" cx="100" cy="107" rx="11" ry="8" fill="#ffe9cc" />
    </g>
  </svg>
</template>

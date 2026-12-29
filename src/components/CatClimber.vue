<!--
  O gato que acompanha a rolagem. Desenho original; decorativo.
  Quem o move é src/companion.ts, pelo atributo data-state.
-->
<template>
  <div class="climber" data-state="hidden" aria-hidden="true">
    <svg viewBox="0 0 64 88" width="64" height="88" focusable="false">
      <path class="climber-tail" d="M42 66c14 4 22-6 16-16" fill="none" stroke="#f28c28" stroke-width="7" stroke-linecap="round" />

      <g class="pose-hang" stroke="#f28c28" stroke-width="9" stroke-linecap="round">
        <path class="arm-left" d="M22 48 27 7" />
        <path class="arm-right" d="M42 48 37 7" />
        <path class="leg-left" d="M25 66 22 79" />
        <path class="leg-right" d="M39 66 42 79" />
      </g>
      <g class="pose-fall" stroke="#f28c28" stroke-width="9" stroke-linecap="round">
        <path d="M22 50 7 34" />
        <path d="M42 50 57 34" />
        <path d="M24 64 10 76" />
        <path d="M40 64 54 76" />
      </g>

      <ellipse cx="32" cy="56" rx="15" ry="18" fill="#f28c28" />
      <ellipse cx="32" cy="60" rx="8" ry="11" fill="#ffe9cc" />
      <path d="M16 27 14 8l15 9zM48 27l2-19-15 9z" fill="#f28c28" />
      <ellipse cx="32" cy="31" rx="19" ry="16" fill="#f28c28" />
      <path d="M32 16v6m-6-5 1 5m11-5-1 5" stroke="#c9660f" stroke-width="2.500" stroke-linecap="round" />
      <ellipse cx="32" cy="38" rx="10" ry="7" fill="#ffe9cc" />
      <g class="climber-eyes">
        <circle cx="25" cy="30" r="4.500" fill="#fff" />
        <circle cx="39" cy="30" r="4.500" fill="#fff" />
        <circle cx="25.500" cy="30.500" r="2.600" fill="#07182b" />
        <circle cx="38.500" cy="30.500" r="2.600" fill="#07182b" />
      </g>
      <path d="M29.500 35h5L32 37.500z" fill="#c2453a" />
      <path class="pose-hang" d="M32 38c-1 3-4 3-5 1m5-1c1 3 4 3 5 1" fill="none" stroke="#07182b" stroke-width="1.400" stroke-linecap="round" />
      <ellipse class="pose-fall" cx="32" cy="41" rx="2.500" ry="3" fill="#07182b" />
    </svg>
  </div>
</template>

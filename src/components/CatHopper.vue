<!--
  O gato. Desenho original; decorativo. Nasce sentado no primeiro poleiro e,
  com script e movimento liberado, src/companion.ts o leva de bloco em bloco.
-->
<template>
  <div class="cat-hopper" data-state="sit" data-side="left" aria-hidden="true">
    <p class="bubble" hidden />
    <span class="shadow" />
    <div class="body">
      <svg class="sitting" viewBox="44 0 118 118" width="100%" height="100%" focusable="false">
        <path class="cat-tail" d="M108 101c24 6 40-8 36-30-2-11 3-19 12-18" fill="none" stroke="#f28c28" stroke-width="13" stroke-linecap="round" />
        <path d="M50 114c-3-36 8-54 34-54s37 18 34 54z" fill="#f28c28" />
        <path d="M70 114c-1-26 4-37 14-37s15 11 14 37z" fill="#ffe9cc" />
        <path d="M113 84l-12 4m15 8-13 3m-48-15 12 4m-15 8 13 3" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
        <g class="cat-head">
          <path d="M54 36 52 7l23 15zM114 36l2-29-23 15z" fill="#f28c28" />
          <path d="m57 28-1-14 11 8zM111 28l1-14-11 8z" fill="#ffb9a3" />
          <ellipse cx="84" cy="44" rx="34" ry="28" fill="#f28c28" />
          <path d="M84 17v11m-10-9 2 9m18-9-2 9" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="84" cy="56" rx="17" ry="12" fill="#ffe9cc" />
          <g class="cat-eyes">
            <circle cx="70" cy="42" r="7.500" fill="#fff" />
            <circle cx="98" cy="42" r="7.500" fill="#fff" />
            <circle cx="71.500" cy="43" r="4.500" fill="#16213e" />
            <circle cx="96.500" cy="43" r="4.500" fill="#16213e" />
          </g>
          <path d="M80 51h8l-4 4z" fill="#c2453a" />
          <path d="M84 55c-1 5-6 6-9 3m9-3c1 5 6 6 9 3" fill="none" stroke="#16213e" stroke-width="1.800" stroke-linecap="round" />
        </g>
        <ellipse class="cat-paw" cx="68" cy="111" rx="11" ry="7" fill="#ffe9cc" />
        <ellipse cx="100" cy="111" rx="11" ry="7" fill="#ffe9cc" />
      </svg>
      <svg class="jumping" viewBox="0 0 64 88" width="100%" height="100%" focusable="false">
        <path d="M42 66c14 4 22-6 16-16" fill="none" stroke="#f28c28" stroke-width="7" stroke-linecap="round" />
        <path d="M22 50 7 34M42 50l15-16M24 64 10 76M40 64l14 12" fill="none" stroke="#f28c28" stroke-width="9" stroke-linecap="round" />
        <ellipse cx="32" cy="56" rx="15" ry="18" fill="#f28c28" />
        <ellipse cx="32" cy="60" rx="8" ry="11" fill="#ffe9cc" />
        <path d="M16 27 14 8l15 9zM48 27l2-19-15 9z" fill="#f28c28" />
        <ellipse cx="32" cy="31" rx="19" ry="16" fill="#f28c28" />
        <ellipse cx="32" cy="38" rx="10" ry="7" fill="#ffe9cc" />
        <circle cx="25" cy="30" r="4.500" fill="#fff" />
        <circle cx="39" cy="30" r="4.500" fill="#fff" />
        <circle cx="25.500" cy="30.500" r="2.600" fill="#16213e" />
        <circle cx="38.500" cy="30.500" r="2.600" fill="#16213e" />
        <path d="M29.500 35h5L32 37.500z" fill="#c2453a" />
        <ellipse cx="32" cy="41" rx="2.500" ry="3" fill="#16213e" />
      </svg>
    </div>
  </div>
</template>

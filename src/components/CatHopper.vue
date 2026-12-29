<!--
  O gato e o novelo. Desenho original; decorativo. Nasce sentado no cartão dele
  e, com script e movimento liberado, src/companion.ts o leva de bloco em bloco.
  Quatro poses: sentado, de lado (pulo), de barriga para cima e espreguiçando.
-->
<template>
  <div class="cat-hopper" data-state="sit" data-act="idle" data-side="left" aria-hidden="true">
    <p class="bubble" hidden />
    <span class="shadow" />
    <div class="body">
      <svg class="pose sitting" viewBox="44 0 118 118" width="100%" height="100%" focusable="false">
        <path class="cat-tail" d="M108 101c24 6 40-8 36-30-2-11 3-19 12-18" fill="none" stroke="#f28c28" stroke-width="13" stroke-linecap="round" />
        <path d="M50 114c-3-36 8-54 34-54s37 18 34 54z" fill="#f28c28" />
        <path d="M70 114c-1-26 4-37 14-37s15 11 14 37z" fill="#ffe9cc" />
        <path d="M113 84l-12 4m15 8-13 3m-48-15 12 4m-15 8 13 3" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
        <g class="cat-head">
          <g class="ear-left"><path d="M54 36 52 7l23 15z" fill="#f28c28" /><path d="m57 28-1-14 11 8z" fill="#ffb9a3" /></g>
          <g class="ear-right"><path d="M114 36l2-29-23 15z" fill="#f28c28" /><path d="M111 28l1-14-11 8z" fill="#ffb9a3" /></g>
          <ellipse cx="84" cy="44" rx="34" ry="28" fill="#f28c28" />
          <path d="M84 17v11m-10-9 2 9m18-9-2 9" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="84" cy="56" rx="17" ry="12" fill="#ffe9cc" />
          <g class="cat-eyes">
            <circle cx="70" cy="42" r="7.5" fill="#fff" />
            <circle cx="98" cy="42" r="7.5" fill="#fff" />
            <g class="pupils">
              <circle cx="71" cy="43" r="4.5" fill="#231433" />
              <circle cx="97" cy="43" r="4.5" fill="#231433" />
              <circle cx="72.5" cy="41" r="1.5" fill="#fff" />
              <circle cx="98.5" cy="41" r="1.5" fill="#fff" />
            </g>
          </g>
          <path d="M80 51h8l-4 4z" fill="#c2453a" />
          <path d="M84 55c-1 5-6 6-9 3m9-3c1 5 6 6 9 3" fill="none" stroke="#231433" stroke-width="1.8" stroke-linecap="round" />
        </g>
        <ellipse class="cat-paw" cx="68" cy="111" rx="11" ry="7" fill="#ffe9cc" />
        <ellipse cx="100" cy="111" rx="11" ry="7" fill="#ffe9cc" />
      </svg>

      <svg class="pose leap" viewBox="0 0 110 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <path class="side-tail" d="M24 56C8 54 2 40 10 24" fill="none" stroke="#f28c28" stroke-width="9" stroke-linecap="round" />
        <g class="side-hind">
          <path d="M30 62 14 82M40 64 30 84" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M14 82h1M30 84h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <ellipse cx="48" cy="56" rx="29" ry="17" fill="#f28c28" />
        <ellipse cx="50" cy="63" rx="19" ry="8" fill="#ffe9cc" />
        <path d="m38 40 4 11m10-12 2 11" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
        <g class="side-paws">
          <path d="M66 62 90 74M58 64 78 82" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M90 74h1M78 82h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <path d="M62 30 61 11l15 10zM90 29l6-18-18 8z" fill="#f28c28" />
        <circle cx="77" cy="38" r="18" fill="#f28c28" />
        <ellipse cx="81" cy="45" rx="10" ry="7" fill="#ffe9cc" />
        <circle cx="73" cy="35" r="4" fill="#fff" />
        <circle cx="87" cy="35" r="4" fill="#fff" />
        <circle cx="74" cy="35" r="2.4" fill="#231433" />
        <circle cx="88" cy="35" r="2.4" fill="#231433" />
        <path d="M79 42h5l-2.5 2.5z" fill="#c2453a" />
      </svg>

      <svg class="pose belly" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <path class="belly-tail" d="M88 78c18 6 30-2 26-18" fill="none" stroke="#f28c28" stroke-width="9" stroke-linecap="round" />
        <ellipse cx="62" cy="70" rx="34" ry="18" fill="#f28c28" />
        <ellipse cx="62" cy="66" rx="24" ry="12" fill="#ffe9cc" />
        <g class="belly-paws-front">
          <path d="M46 60 40 36M57 56 56 32" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M40 36h1M56 32h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <g class="belly-paws-back">
          <path d="m74 57 5-23m6 27 11-20" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M79 34h1m16 7h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <path d="M14 56 2 46l4 19zM12 76 3 88l18-3z" fill="#f28c28" />
        <circle cx="24" cy="68" r="19" fill="#f28c28" />
        <ellipse cx="27" cy="72" rx="11" ry="8" fill="#ffe9cc" />
        <path d="M15 63q4-5 8 0m7-1q4-5 8 0" fill="none" stroke="#231433" stroke-width="2.2" stroke-linecap="round" />
        <path d="M25 68h5l-2.5 3z" fill="#c2453a" />
        <path d="M23 75q4.500 4 9 0" fill="none" stroke="#231433" stroke-width="1.8" stroke-linecap="round" />
      </svg>

      <svg class="pose bow" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <path d="M24 42C8 34 8 18 20 8" fill="none" stroke="#f28c28" stroke-width="9" stroke-linecap="round" />
        <path d="M30 50 26 83M42 54v29" stroke="#f28c28" stroke-width="11" stroke-linecap="round" />
        <path d="M22 46c6-18 30-14 44 2s22 14 22 26-20 12-34 6-38-12-32-34z" fill="#f28c28" />
        <path d="M70 80h34M64 83h28" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
        <path d="M104 80h1M92 83h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        <path d="M70 46 68 27l16 11zM100 46l6-18-19 9z" fill="#f28c28" />
        <circle cx="86" cy="57" r="19" fill="#f28c28" />
        <ellipse cx="89" cy="64" rx="12" ry="9" fill="#ffe9cc" />
        <path d="M76 53q4 4 8 0m7 0q4 4 8 0" fill="none" stroke="#231433" stroke-width="2.2" stroke-linecap="round" />
        <path d="M86 59h6l-3 3z" fill="#c2453a" />
        <ellipse class="yawn" cx="89" cy="68" rx="4.500" ry="5" fill="#231433" />
      </svg>
    </div>
    <svg class="yarn" viewBox="0 0 40 28" focusable="false">
      <path class="thread" d="M34 24c-6 6-14-3-20 1S4 29 0 25" pathLength="1" fill="none" stroke="#9c5fd0" stroke-width="1.8" stroke-linecap="round" />
      <g class="ball">
        <circle cx="24" cy="15" r="11" fill="#7b3fb5" />
        <path d="M15 9q11 1 17 13M13 16q9 0 14 10M20 4q13 4 14 15" fill="none" stroke="#c9a5f5" stroke-width="1.6" stroke-linecap="round" />
      </g>
    </svg>
  </div>
</template>

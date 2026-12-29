<!--
  O gato e o novelo. Desenho original; decorativo. Nasce sentado no cartão dele
  e, com script e movimento liberado, src/companion.ts o leva de bloco em bloco.
  Quatro poses: sentado, de lado (pulo), de barriga para cima e espreguiçando.
-->
<template>
  <div class="cat-hopper" data-state="sit" data-act="idle" data-side="left" aria-hidden="true">
    <p class="bubble" hidden />
    <span class="shadow" />
    <!-- luz de cima e da esquerda; fica fora das poses para valer em todas -->
    <svg class="paints" width="0" height="0" focusable="false">
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffb862" />
          <stop offset="0.5" stop-color="#f28c28" />
          <stop offset="1" stop-color="#c9670f" />
        </linearGradient>
        <radialGradient id="skull" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#ffc277" />
          <stop offset="0.55" stop-color="#f28c28" />
          <stop offset="1" stop-color="#cc6a12" />
        </radialGradient>
        <linearGradient id="cream" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stop-color="#fff6e8" />
          <stop offset="1" stop-color="#f4d4a8" />
        </linearGradient>
      </defs>
    </svg>
    <div class="body">
      <svg class="pose sitting" viewBox="44 -4 124 122" width="100%" height="100%" focusable="false">
        <ellipse cx="92" cy="113" rx="42" ry="5" fill="#000" opacity="0.16" />
        <g class="cat-tail">
          <path d="M104 114c28 4 52-10 50-32-1-11 2-17 8-20 3-5-2-9-7-7-10 4-15 14-14 27 1 13-15 21-35 16z" fill="url(#fur)" />
          <path d="M162 62c3-5-2-9-7-7-5 2-8 6-10 11 6 1 12-1 17-4z" fill="url(#cream)" />
          <path d="m143 82 11 1m-15 14 9 7" stroke="#b85a10" stroke-width="3" stroke-linecap="round" />
        </g>
        <path d="M58 114c-6-30 4-58 30-58 24 0 40 24 34 58z" fill="url(#fur)" />
        <!-- anca de perto, por cima do corpo -->
        <path d="M98 114c-6-22 4-36 18-32 9 6 11 20 6 32z" fill="url(#skull)" />
        <path d="M64 98c-6-14 0-27 14-27s21 13 16 27c-8 6-22 6-30 0z" fill="url(#cream)" />
        <path d="M113 72q-8 1-13 8m20 8q-9-1-15 6m-41-20q6 2 8 8" fill="none" stroke="#b85a10" stroke-width="3.5" stroke-linecap="round" />
        <!-- patas: a de trás um tom abaixo, a da frente sobre ela -->
        <path d="M89 90c2 8 3 15 2 21" fill="none" stroke="#dd7a18" stroke-width="12" stroke-linecap="round" />
        <ellipse cx="93" cy="111.5" rx="10" ry="6.5" fill="#f4d4a8" />
        <path d="M76 88c-3 9-5 16-7 23" fill="none" stroke="#c9670f" stroke-width="15" stroke-linecap="round" opacity="0.55" />
        <path d="M74 88c-3 9-5 16-7 23" fill="none" stroke="#f7962f" stroke-width="13" stroke-linecap="round" />
        <ellipse class="cat-paw" cx="67" cy="111" rx="12" ry="7" fill="url(#cream)" />
        <ellipse cx="111" cy="112" rx="11" ry="6" fill="url(#cream)" />
        <ellipse cx="80" cy="71" rx="25" ry="7" fill="#7a3a06" opacity="0.28" />
        <g class="cat-head">
          <g class="ear-left"><path d="M53 36 50 8l24 15z" fill="url(#fur)" /><path d="m55 28-2-13 11 8z" fill="#ffb9a3" /></g>
          <g class="ear-right"><path d="M110 34l8-27-27 14z" fill="#d9741a" /><path d="m108 26 5-12-12 8z" fill="#f2a08a" /></g>
          <path d="M82 15c22 0 35 13 34 29l6 11-9 1c-6 10-17 16-31 16-21 0-35-12-35-28S60 15 82 15z" fill="url(#skull)" />
          <ellipse cx="69" cy="27" rx="12" ry="6" fill="#fff" opacity="0.2" transform="rotate(-24 69 27)" />
          <path d="M79 17q-1 6 0 11m-11-9q0 6 4 9m19-10q-3 5-6 8m27 26-10-2m9 8-9-3" fill="none" stroke="#b85a10" stroke-width="3.5" stroke-linecap="round" />
          <ellipse cx="72" cy="57" rx="11" ry="9" fill="url(#cream)" />
          <ellipse cx="85" cy="57" rx="13" ry="10" fill="url(#cream)" />
          <g class="cat-eyes">
            <ellipse cx="65" cy="43" rx="6.5" ry="7.5" fill="#fff" />
            <ellipse cx="94" cy="43" rx="8" ry="8" fill="#fff" />
            <g class="pupils">
              <ellipse cx="65" cy="44" rx="3.8" ry="4.6" fill="#231433" />
              <ellipse cx="93" cy="44" rx="4.8" ry="5" fill="#231433" />
              <circle cx="66.5" cy="42" r="1.4" fill="#fff" />
              <circle cx="95" cy="42" r="1.7" fill="#fff" />
            </g>
          </g>
          <path d="M73 51h9l-4.5 4.5z" fill="#c2453a" />
          <path d="M78 56c-1 4-5 5-8 3m8-3c1 5 6 6 10 3" fill="none" stroke="#231433" stroke-width="1.8" stroke-linecap="round" />
          <path d="m60 55-13-2m13 7-12 3m51-8 16-3m-16 8 15 3" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity="0.8" />
        </g>
      </svg>

      <svg class="pose leap" viewBox="0 0 110 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g class="side-tail">
          <path d="M24 56C8 54 2 40 10 24" fill="none" stroke="#e07e1c" stroke-width="9" stroke-linecap="round" />
          <path d="M9 29q-1-3 1-5" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        </g>
        <g class="side-hind">
          <path d="M30 62 14 82" stroke="#c9670f" stroke-width="10" stroke-linecap="round" />
          <path d="M40 64 30 84" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M14 82h1M30 84h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <ellipse cx="48" cy="56" rx="29" ry="17" fill="url(#fur)" />
        <ellipse cx="50" cy="63" rx="19" ry="8" fill="url(#cream)" />
        <path d="m38 40 4 11m10-12 2 11" stroke="#c9660f" stroke-width="4" stroke-linecap="round" />
        <g class="side-paws">
          <path d="M58 64 78 82" stroke="#c9670f" stroke-width="10" stroke-linecap="round" />
          <path d="M66 62 90 74" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M90 74h1M78 82h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <path d="M62 30 61 11l15 10zM90 29l6-18-18 8z" fill="#f28c28" />
        <ellipse cx="62" cy="47" rx="11" ry="6" fill="#7a3a06" opacity="0.25" />
        <circle cx="77" cy="38" r="18" fill="url(#skull)" />
        <ellipse cx="81" cy="45" rx="10" ry="7" fill="url(#cream)" />
        <circle cx="73" cy="35" r="4" fill="#fff" />
        <circle cx="87" cy="35" r="4" fill="#fff" />
        <circle cx="74" cy="35" r="2.4" fill="#231433" />
        <circle cx="88" cy="35" r="2.4" fill="#231433" />
        <path d="M79 42h5l-2.5 2.5z" fill="#c2453a" />
      </svg>

      <svg class="pose belly" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g class="belly-tail">
          <path d="M88 78c18 6 30-2 26-18" fill="none" stroke="#e07e1c" stroke-width="9" stroke-linecap="round" />
          <path d="M115 64q0-2-1-4" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        </g>
        <ellipse cx="62" cy="86" rx="40" ry="4" fill="#000" opacity="0.16" />
        <ellipse cx="62" cy="70" rx="34" ry="18" fill="url(#fur)" />
        <ellipse cx="62" cy="66" rx="24" ry="12" fill="url(#cream)" />
        <g class="belly-paws-front">
          <path d="M57 56 56 32" stroke="#c9670f" stroke-width="10" stroke-linecap="round" />
          <path d="M46 60 40 36" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M40 36h1M56 32h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <g class="belly-paws-back">
          <path d="m74 57 5-23m6 27 11-20" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
          <path d="M79 34h1m16 7h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <path d="M14 56 2 46l4 19zM12 76 3 88l18-3z" fill="#f28c28" />
        <ellipse cx="38" cy="74" rx="8" ry="13" fill="#7a3a06" opacity="0.25" />
        <circle cx="24" cy="68" r="19" fill="url(#skull)" />
        <ellipse cx="27" cy="72" rx="11" ry="8" fill="url(#cream)" />
        <path d="M15 63q4-5 8 0m7-1q4-5 8 0" fill="none" stroke="#231433" stroke-width="2.2" stroke-linecap="round" />
        <path d="M25 68h5l-2.5 3z" fill="#c2453a" />
        <path d="M23 75q4.500 4 9 0" fill="none" stroke="#231433" stroke-width="1.8" stroke-linecap="round" />
      </svg>

      <svg class="pose bow" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <path d="M24 42C8 34 8 18 20 8" fill="none" stroke="#e07e1c" stroke-width="9" stroke-linecap="round" />
        <path d="m17 11 3-3" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        <path d="M42 54v29" stroke="#c9670f" stroke-width="11" stroke-linecap="round" />
        <path d="M30 50 26 83" stroke="#f28c28" stroke-width="11" stroke-linecap="round" />
        <path d="M22 46c6-18 30-14 44 2s22 14 22 26-20 12-34 6-38-12-32-34z" fill="url(#fur)" />
        <path d="M70 80h34M64 83h28" stroke="#f28c28" stroke-width="10" stroke-linecap="round" />
        <path d="M104 80h1M92 83h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        <path d="M70 46 68 27l16 11zM100 46l6-18-19 9z" fill="#f28c28" />
        <ellipse cx="72" cy="66" rx="7" ry="12" fill="#7a3a06" opacity="0.25" />
        <circle cx="86" cy="57" r="19" fill="url(#skull)" />
        <ellipse cx="89" cy="64" rx="12" ry="9" fill="url(#cream)" />
        <path d="M76 53q4 4 8 0m7 0q4 4 8 0" fill="none" stroke="#231433" stroke-width="2.2" stroke-linecap="round" />
        <path d="M86 59h6l-3 3z" fill="#c2453a" />
        <ellipse class="yawn" cx="89" cy="68" rx="4.500" ry="5" fill="#231433" />
      </svg>
    </div>
    <svg class="yarn" viewBox="0 0 40 28" focusable="false">
      <path class="thread" d="M34 24c-6 6-14-3-20 1S4 29 0 25" pathLength="1" fill="none" stroke="#9c5fd0" stroke-width="1.8" stroke-linecap="round" />
      <g class="ball">
        <circle cx="24" cy="15" r="11" fill="#7b3fb5" />
        <circle cx="20" cy="11" r="5" fill="#fff" opacity="0.18" />
        <path d="M15 9q11 1 17 13M13 16q9 0 14 10M20 4q13 4 14 15" fill="none" stroke="#c9a5f5" stroke-width="1.6" stroke-linecap="round" />
      </g>
    </svg>
  </div>
</template>

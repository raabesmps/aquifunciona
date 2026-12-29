<!--
  O gato e o novelo. Desenho original; decorativo. Nasce sentado no cartão dele
  e, com script e movimento liberado, src/companion.ts o leva de bloco em bloco.
  Cinco poses: sentado, pulando, andando, de barriga para cima e espreguiçando.
-->
<template>
  <div class="cat-hopper" data-state="sit" data-act="idle" data-side="left" aria-hidden="true">
    <p class="bubble" hidden />
    <span class="shadow" />
    <!-- luz de cima e da esquerda; fica fora das poses para valer em todas -->
    <svg class="paints" width="0" height="0" focusable="false">
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffae45" />
          <stop offset="0.5" stop-color="#ff8a12" />
          <stop offset="1" stop-color="#e06400" />
        </linearGradient>
        <radialGradient id="skull" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#ffba55" />
          <stop offset="0.55" stop-color="#ff8a12" />
          <stop offset="1" stop-color="#e56800" />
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
          <path d="m143 82 11 1m-15 14 9 7" stroke="#b44700" stroke-width="3" stroke-linecap="round" />
        </g>
        <path d="M62 108C56 76 64 56 83 56s27 20 21 52z" fill="url(#fur)" />
        <path d="M64 70q7 1 11 7m-14 4q7 1 11 6m31-17q-7 1-11 7m14 4q-7 1-11 6" fill="none" stroke="#b44700" stroke-width="4" stroke-linecap="round" />
        <!-- coxas traseiras, uma de cada lado, com o pé aparecendo -->
        <path d="M68 83c-18-1-29 13-24 26 4 9 18 8 26 3z" fill="url(#skull)" />
        <path d="M98 83c18-1 29 13 24 26-4 9-18 8-26 3z" fill="url(#skull)" />
        <path d="m47 96 11 3m-10 6 9 1m62-10-11 3m10 6-9 1" stroke="#b44700" stroke-width="3.5" stroke-linecap="round" />
        <ellipse cx="54" cy="113" rx="11" ry="5.500" fill="url(#cream)" />
        <ellipse cx="112" cy="113" rx="11" ry="5.500" fill="url(#cream)" />
        <path d="M72 70c-3 16 4 26 11 28 7-2 14-12 11-28z" fill="url(#cream)" />
        <ellipse cx="80" cy="71" rx="25" ry="7" fill="#7a3a06" opacity="0.28" />
        <g class="cat-head">
          <g class="ear-left"><path d="M53 36 50 8l24 15z" fill="url(#fur)" /><path d="m55 28-2-13 11 8z" fill="#ffb9a3" /></g>
          <g class="ear-right"><path d="M110 34l8-27-27 14z" fill="#f07300" /><path d="m108 26 5-12-12 8z" fill="#f2a08a" /></g>
          <path d="M82 15c22 0 35 13 34 29l6 11-9 1c-6 10-17 16-31 16-21 0-35-12-35-28S60 15 82 15z" fill="url(#skull)" />
          <ellipse cx="69" cy="27" rx="12" ry="6" fill="#fff" opacity="0.2" transform="rotate(-24 69 27)" />
          <path d="M79 17q-1 6 0 11m-11-9q0 6 4 9m19-10q-3 5-6 8m27 26-10-2m9 8-9-3" fill="none" stroke="#b44700" stroke-width="3.5" stroke-linecap="round" />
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
        <g>
          <path d="M86 111c0-10-2-24-1-30 1-10 13-10 14 0 1 6-1 20-1 30z" fill="#ff962a" />
          <path d="M86 111c0-10-2-24-1-30m14 0c1 6-1 20-1 30" fill="none" stroke="#d96000" stroke-width="1.600" stroke-linecap="round" />
          <path d="M87 96q5 2 10 0" fill="none" stroke="#c95200" stroke-width="2.600" stroke-linecap="round" />
          <ellipse cx="92" cy="112.500" rx="8.500" ry="6" fill="url(#cream)" />
          <path d="M89.5 113v4m5-4v4" stroke="#c9873f" stroke-width="1.300" stroke-linecap="round" />
        </g>
        <g class="cat-paw">
          <path d="M68 111c0-10-2-24-1-30 1-10 13-10 14 0 1 6-1 20-1 30z" fill="#ff962a" />
          <path d="M68 111c0-10-2-24-1-30m14 0c1 6-1 20-1 30" fill="none" stroke="#d96000" stroke-width="1.600" stroke-linecap="round" />
          <path d="M69 96q5 2 10 0" fill="none" stroke="#c95200" stroke-width="2.600" stroke-linecap="round" />
          <ellipse cx="74" cy="112.500" rx="8.500" ry="6" fill="url(#cream)" />
          <path d="M71.5 113v4m5-4v4" stroke="#c9873f" stroke-width="1.300" stroke-linecap="round" />
        </g>
      </svg>

      <svg class="pose leap" viewBox="0 0 110 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g class="side-tail">
          <path d="M24 56C8 54 2 40 10 24" fill="none" stroke="#f57600" stroke-width="9" stroke-linecap="round" />
          <path d="M9 29q-1-3 1-5" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        </g>
        <g class="side-hind">
          <path d="M30 62 14 82" stroke="#e06400" stroke-width="10" stroke-linecap="round" />
          <path d="M40 64 30 84" stroke="#ff8a12" stroke-width="10" stroke-linecap="round" />
          <path d="M14 82h1M30 84h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <ellipse cx="48" cy="56" rx="29" ry="17" fill="url(#fur)" />
        <ellipse cx="50" cy="63" rx="19" ry="8" fill="url(#cream)" />
        <path d="m30 45 5 11m5-15 4 12m9-13 1 12m9-10-2 10" stroke="#b44700" stroke-width="4.500" stroke-linecap="round" />
        <g class="side-paws">
          <path d="M58 64 78 82" stroke="#e06400" stroke-width="10" stroke-linecap="round" />
          <path d="M66 62 90 74" stroke="#ff8a12" stroke-width="10" stroke-linecap="round" />
          <path d="M90 74h1M78 82h1" stroke="#ffe9cc" stroke-width="10" stroke-linecap="round" />
        </g>
        <path d="M62 30 61 11l15 10zM90 29l6-18-18 8z" fill="#ff8a12" />
        <ellipse cx="62" cy="47" rx="11" ry="6" fill="#7a3a06" opacity="0.25" />
        <circle cx="77" cy="38" r="18" fill="url(#skull)" />
        <ellipse cx="81" cy="45" rx="10" ry="7" fill="url(#cream)" />
        <circle cx="73" cy="35" r="4" fill="#fff" />
        <circle cx="87" cy="35" r="4" fill="#fff" />
        <circle cx="74" cy="35" r="2.4" fill="#231433" />
        <circle cx="88" cy="35" r="2.4" fill="#231433" />
        <path d="M79 42h5l-2.5 2.5z" fill="#c2453a" />
      </svg>

      <svg class="pose walk" viewBox="0 0 110 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g class="step-b hip-back">
          <path d="M36 60v22" stroke="#d65f00" stroke-width="10" stroke-linecap="round" />
          <path d="M36 83h3" stroke="#ffe9cc" stroke-width="9" stroke-linecap="round" />
        </g>
        <g class="step-a hip-front">
          <path d="M76 60v22" stroke="#d65f00" stroke-width="10" stroke-linecap="round" />
          <path d="M76 83h3" stroke="#ffe9cc" stroke-width="9" stroke-linecap="round" />
        </g>
        <g class="walk-trunk">
          <g class="walk-tail">
            <path d="M28 52C14 48 10 32 14 18c2-9 12-12 16-5" fill="none" stroke="#f57600" stroke-width="10" stroke-linecap="round" />
            <path d="M29 12q2 2 1 4" fill="none" stroke="#ffd9a8" stroke-width="7" stroke-linecap="round" />
            <path d="m12 40 10-3m-11-10 9 1" stroke="#b44700" stroke-width="3.500" stroke-linecap="round" />
          </g>
          <ellipse cx="52" cy="57" rx="31" ry="17" fill="url(#fur)" />
          <ellipse cx="56" cy="66" rx="19" ry="7" fill="url(#cream)" />
          <path d="m34 43 4 12m8-15 3 13m10-13v12" stroke="#b44700" stroke-width="4.500" stroke-linecap="round" />
          <path d="M70 30 68 9l17 11zM96 27l7-19-19 7z" fill="#ff8a12" />
          <path d="m72 24-1-9 8 5zm22-2 4-9-9 4z" fill="#ffb9a3" />
          <circle cx="84" cy="37" r="19" fill="url(#skull)" />
          <path d="M82 20v7m-7-5 2 6m13-7-2 6" stroke="#b44700" stroke-width="3" stroke-linecap="round" />
          <ellipse cx="89" cy="45" rx="11" ry="8" fill="url(#cream)" />
          <ellipse cx="80" cy="34" rx="4.500" ry="5" fill="#fff" />
          <ellipse cx="94" cy="34" rx="4.500" ry="5" fill="#fff" />
          <circle cx="81.500" cy="34" r="2.700" fill="#231433" />
          <circle cx="95.500" cy="34" r="2.700" fill="#231433" />
          <path d="M87 41h6l-3 3z" fill="#c2453a" />
          <path d="M90 44q-2 4-6 2m6-2q2 4 6 2" fill="none" stroke="#231433" stroke-width="1.600" stroke-linecap="round" />
        </g>
        <g class="step-a hip-back">
          <path d="M30 60v22" stroke="#ff9422" stroke-width="10" stroke-linecap="round" />
          <path d="M30 83h3" stroke="#ffe9cc" stroke-width="9" stroke-linecap="round" />
        </g>
        <g class="step-b hip-front">
          <path d="M70 60v22" stroke="#ff9422" stroke-width="10" stroke-linecap="round" />
          <path d="M70 83h3" stroke="#ffe9cc" stroke-width="9" stroke-linecap="round" />
        </g>
      </svg>

      <svg class="pose belly" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g class="belly-tail">
          <path d="M88 78c18 6 30-2 26-18" fill="none" stroke="#f57600" stroke-width="9" stroke-linecap="round" />
          <path d="M115 64q0-2-1-4" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        </g>
        <ellipse cx="62" cy="86" rx="40" ry="4" fill="#000" opacity="0.16" />
        <ellipse cx="62" cy="70" rx="34" ry="18" fill="url(#fur)" />
        <ellipse cx="62" cy="66" rx="24" ry="12" fill="url(#cream)" />
        <path d="m31 66 9 3m-7 8 9-3m51-8-9 3m7 8-9-3" stroke="#b44700" stroke-width="4" stroke-linecap="round" />
        <g class="belly-paws-front">
          <path d="M57 56 56 32" stroke="#e06400" stroke-width="10" stroke-linecap="round" />
          <path d="M46 60 40 36" stroke="#ff8a12" stroke-width="10" stroke-linecap="round" />
          <path d="M40 36h1M56 32h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <g class="belly-paws-back">
          <path d="m74 57 5-23m6 27 11-20" stroke="#ff8a12" stroke-width="10" stroke-linecap="round" />
          <path d="M79 34h1m16 7h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        </g>
        <path d="M14 56 2 46l4 19zM12 76 3 88l18-3z" fill="#ff8a12" />
        <ellipse cx="38" cy="74" rx="8" ry="13" fill="#7a3a06" opacity="0.25" />
        <circle cx="24" cy="68" r="19" fill="url(#skull)" />
        <ellipse cx="27" cy="72" rx="11" ry="8" fill="url(#cream)" />
        <path d="M15 63q4-5 8 0m7-1q4-5 8 0" fill="none" stroke="#231433" stroke-width="2.2" stroke-linecap="round" />
        <path d="M25 68h5l-2.5 3z" fill="#c2453a" />
        <path d="M23 75q4.500 4 9 0" fill="none" stroke="#231433" stroke-width="1.8" stroke-linecap="round" />
      </svg>

      <svg class="pose bow" viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
        <path d="M24 42C8 34 8 18 20 8" fill="none" stroke="#f57600" stroke-width="9" stroke-linecap="round" />
        <path d="m17 11 3-3" fill="none" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round" />
        <path d="M42 54v29" stroke="#e06400" stroke-width="11" stroke-linecap="round" />
        <path d="M30 50 26 83" stroke="#ff8a12" stroke-width="11" stroke-linecap="round" />
        <path d="M22 46c6-18 30-14 44 2s22 14 22 26-20 12-34 6-38-12-32-34z" fill="url(#fur)" />
        <path d="m34 38-2 12m13-13-3 13m13-7-5 11" stroke="#b44700" stroke-width="4" stroke-linecap="round" />
        <path d="M70 80h34M64 83h28" stroke="#ff8a12" stroke-width="10" stroke-linecap="round" />
        <path d="M104 80h1M92 83h1" stroke="#ffe9cc" stroke-width="11" stroke-linecap="round" />
        <path d="M70 46 68 27l16 11zM100 46l6-18-19 9z" fill="#ff8a12" />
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

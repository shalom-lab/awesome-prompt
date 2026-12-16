<template>
  <svg class="library-art" viewBox="0 0 430 180" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="cover" x2=".75" y2="1">
        <stop stop-color="#83aaff"/><stop offset="1" stop-color="#3259d4"/>
      </linearGradient>
      <linearGradient id="sheet" x2="1" y2=".8">
        <stop stop-color="#fff"/><stop offset="1" stop-color="#e1ebff"/>
      </linearGradient>
      <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="1.1" fill="#7894e6"/>
      </pattern>
      <g id="spark"><path d="M0-14Q1-1 13 0Q1 1 0 14Q-1 1-13 0Q-1-1 0-14Z"/></g>
    </defs>
    <path fill="url(#dots)" opacity=".38" d="M36 39h365v125H36z"/>
    <g stroke="#809eec" opacity=".5" transform="rotate(-15 220 94)">
      <ellipse cx="220" cy="94" rx="195" ry="54"/>
      <ellipse cx="220" cy="94" rx="166" ry="79" stroke-dasharray="3 7"/>
      <circle cx="67" cy="61" r="4" fill="#7196ff"/>
      <circle cx="369" cy="128" r="3" fill="#7196ff"/>
    </g>
    <g transform="translate(61 -2)">
      <path d="M74 100 187 40l100 46v30q0 6-7 10l-102 54q-9 5-19 0l-85-44q-6-3-6-10v-17z" fill="#284ec3"/>
      <path d="m70 113 93 47q6 3 14-1l108-56v11l-109 57q-6 3-13 0l-93-47Z" fill="#c0d5ff"/>
      <path d="m74 100 104-54q8-4 17 0l86 42q12 6 0 13l-105 55q-7 4-15 0l-87-44q-12-6 0-12Z" fill="url(#cover)"/>
      <path d="m85 80 102-52q6-3 12 0l82 41v10q0 4-6 7l-97 51q-7 4-14 1l-79-40q-5-3-5-7v-6Z" fill="#adc7fc"/>
      <path d="m85 79 99-51q8-4 16 0l78 39q8 4 0 9l-100 52q-7 4-14 0L85 88q-8-4 0-9Z" fill="url(#sheet)" stroke="#fff"/>
      <path d="m109 90 28 14-34 18-1-12-25-2Z" fill="#ff9964"/>
      <path d="m87 54 97-49q7-4 15 0l81 39q8 4 0 9l-98 51q-8 4-16 0L87 63q-8-5 0-9Z" fill="#90affb" transform="translate(0 6)"/>
      <path d="m87 54 97-49q7-4 15 0l81 39q8 4 0 9l-98 51q-8 4-16 0L87 63q-8-5 0-9Z" fill="url(#sheet)" stroke="white"/>
      <g transform="matrix(.94 .46 -1 .52 189 15)" stroke-linecap="round">
        <rect width="37" height="32" rx="8" fill="url(#cover)"/>
        <path d="m11 10 6 6-6 6m10 0h6" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M48 9h27M48 21h18M4 46h71M4 59h52" stroke="#adc6fa" stroke-width="5"/>
      </g>
    </g>
    <use href="#spark" x="126" y="47" fill="#527cea"/>
    <use href="#spark" x="360" y="91" fill="#7395ef"/>
    <use href="#spark" transform="translate(375 74) scale(.48)" fill="#527cea"/>
  </svg>
</template>

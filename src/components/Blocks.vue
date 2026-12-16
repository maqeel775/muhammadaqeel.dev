<template>
  <svg viewBox="0 0 600 360" role="img" aria-label="Isometric network of smart contract blocks">
    <defs>
      <pattern id="lattice" width="100" height="58" patternUnits="userSpaceOnUse">
        <path d="M0 0l100 58M0 58 100 0" stroke="#272420" opacity=".16" fill="none"/>
      </pattern>
      <g id="block" stroke="#242422" stroke-linejoin="round" stroke-width="1.6">
        <path d="M-45 0 0-26 45 0 0 26Z" fill="#fffdf4"/>
        <path d="M-45 0 0 26V78L-45 52Z" fill="#deddd5"/>
        <path d="M45 0 0 26V78L45 52Z" fill="currentColor"/>
      </g>
    </defs>
    <path d="M0 0H600V360H0Z" fill="url(#lattice)"/>
    <path d="M0 184 300 10 600 184 300 358ZM0 10l600 348M0 358 600 10" stroke="#292a25" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>
    <g color="#242422">
      <use href="#block" x="150" y="110"/><use href="#block" x="450" y="110"/>
      <use href="#block" x="300" y="159"/><use href="#block" x="300" y="98" color="#ff5826"/>
      <use href="#block" x="150" y="195" color="#ff5826"/><use href="#block" x="450" y="195"/>
    </g>
  </svg>
</template>

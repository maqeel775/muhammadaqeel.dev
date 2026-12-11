<script setup>
import { facts } from '../data.js'
</script>

<template>
  <div class="ticker" aria-label="Key facts">
    <div class="track">
      <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : undefined">
        <li v-for="f in facts" :key="f.label"><b>{{ f.value }}</b> {{ f.label }}</li>
      </ul>
    </div>
  </div>
</template>

<style>
.ticker{background:var(--deep);color:var(--deep-ink);overflow:hidden;border-block:1px solid #0e3a4a}
.track{display:flex;width:max-content;animation:tick 38s linear infinite}
.ticker:hover .track{animation-play-state:paused}
.track ul{display:flex;margin:0;padding:0;list-style:none}
.track li{display:flex;align-items:center;gap:12px;padding:18px 28px;white-space:nowrap;font-size:15px}
.track li b{font-family:"Space Grotesk";font-size:22px;font-weight:600;color:#fff}
.track li::before{content:"";width:9px;height:9px;background:var(--accent);transform:rotate(45deg)}
@keyframes tick{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.track{width:auto;flex-wrap:wrap}.track ul+ul{display:none}.track ul{flex-wrap:wrap}}
</style>

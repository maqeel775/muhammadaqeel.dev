<script setup>
import { services } from '../data.js'
const icons = {
  qa: 'M4 12l5 5L20 6',
  bot: 'M8 9h.01M16 9h.01M5 5h14v11H9l-4 3z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  chain: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1'
}
</script>

<template>
  <section class="band services" aria-labelledby="what-h">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <h2 id="what-h">What I do</h2>
          <p class="intro">Four kinds of work, all around trading products: making sure they behave, automating them and measuring them.</p>
        </div>
      </div>
      <ul class="svc">
        <li v-for="s in services" :key="s.title">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[s.icon]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.services{padding-top:0}
.svc{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.svc li{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:24px}
.svc svg{width:38px;height:38px;padding:8px;border-radius:10px;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent)}
.svc h3{font-size:19px;margin-top:16px;line-height:1.25}
.svc p{margin-top:8px;color:var(--soft);font-size:15px}
@media (max-width:980px){.svc{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.svc{grid-template-columns:1fr}}
</style>

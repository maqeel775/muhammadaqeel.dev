<script setup>
import { moreWork } from '../data.js'
</script>

<template>
  <section class="band more" aria-labelledby="more-h">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <h2 id="more-h">More projects</h2>
          <p class="intro">Six years at Interware covered exchanges, contracts, enterprise chains and analytics.</p>
        </div>
      </div>
      <ul class="cards">
        <li v-for="p in moreWork" :key="p.title">
          <p class="m">{{ p.meta }}</p>
          <h3>{{ p.title }}</h3>
          <p class="t">{{ p.text }}</p>
          <ul class="tags"><li v-for="t in p.tags" :key="t">{{ t }}</li></ul>
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.cards{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.cards>li{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:26px;display:flex;flex-direction:column}
.cards .m{font-size:13.5px;color:var(--soft);font-weight:500}
.cards h3{font-size:21px;line-height:1.25;margin-top:6px}
.cards .t{margin:10px 0 18px;color:var(--soft);font-size:15.5px;flex:1}
@media (max-width:720px){.cards{grid-template-columns:1fr}}
</style>

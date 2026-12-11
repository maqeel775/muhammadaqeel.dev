<script setup>
import { skills } from '../data.js'
</script>

<template>
  <section id="skills" class="band alt">
    <div class="wrap">
      <h2>Skills, layer by layer</h2>
      <p class="intro">From the data at the bottom to the exchange at the top, I've worked at every layer of a crypto product.</p>
      <div class="layers">
        <div
          v-for="(layer, i) in skills"
          :key="layer.name"
          class="layer"
          :class="{ hot: layer.hot }"
          :style="{ '--step': i }"
        >
          <h3>{{ layer.name }}<small>{{ layer.note }}</small></h3>
          <div class="tags"><span v-for="t in layer.tags" :key="t">{{ t }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.layers{margin-top:44px;display:grid;gap:12px}
.layer{display:grid;grid-template-columns:220px minmax(0,1fr);gap:24px;align-items:center;background:var(--card);border:1.5px solid var(--ink);border-radius:14px;padding:18px 22px;box-shadow:6px 6px 0 var(--ink);margin-left:calc(var(--step) * 1.6%)}
.layer h3{font-size:19px;margin:0}
.layer h3 small{display:block;font-family:Inter;font-weight:500;font-size:13.5px;color:var(--soft);letter-spacing:0;margin-top:2px}
.tags{display:flex;flex-wrap:wrap;gap:7px}
.tags span{font-size:14px;padding:5px 12px;border-radius:999px;background:var(--bg);border:1px solid var(--line);white-space:nowrap}
.layer.hot{background:var(--accent);color:#fff;border-color:#06222e}
.layer.hot small{color:#e3e9ff}
.layer.hot .tags span{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.4);color:#fff}
@media (max-width:760px){.layer{grid-template-columns:1fr;gap:12px;margin-left:0}}
</style>

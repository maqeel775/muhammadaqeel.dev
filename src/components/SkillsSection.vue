<script setup>
import { skills } from '../data.js'
</script>

<template>
  <section id="skills" class="band" aria-labelledby="skills-h">
    <div class="wrap">
      <div class="sec-head"><h2 id="skills-h">Skills and tools</h2></div>
      <dl class="skills">
        <div v-for="s in skills" :key="s.name">
          <dt>{{ s.name }}</dt>
          <dd><ul class="tags"><li v-for="t in s.tags" :key="t">{{ t }}</li></ul></dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style>
.skills{margin:0;display:grid;border-top:1px solid var(--line)}
.skills>div{display:grid;grid-template-columns:220px minmax(0,1fr);gap:20px;padding:18px 0;border-bottom:1px solid var(--line);align-items:start}
.skills dt{font-family:"Space Grotesk";font-weight:600;font-size:18px;padding-top:2px}
.skills dd{margin:0}
.skills .tags li{background:var(--surface);border:1px solid var(--line)}
@media (max-width:680px){.skills>div{grid-template-columns:1fr;gap:10px}}
</style>

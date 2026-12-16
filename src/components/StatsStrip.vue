<script setup>
import { stats } from '../data.js'
</script>

<template>
  <section class="stats" aria-label="In numbers">
    <div class="wrap">
      <dl>
        <div v-for="s in stats" :key="s.label">
          <dt>{{ s.label }}</dt>
          <dd class="disp">{{ s.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style>
.stats{padding:clamp(16px,2vw,24px) 0 clamp(56px,6vw,80px)}
.stats dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0;border:1px solid var(--line);border-radius:var(--r);background:var(--surface);overflow:hidden}
.stats dl>div{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;padding:22px 24px;border-left:1px solid var(--line)}
.stats dl>div:first-child{border-left:0}
.stats dd{margin:0;font-size:clamp(30px,3.2vw,40px);line-height:1}
.stats dt{color:var(--soft);font-size:14.5px;line-height:1.4}
@media (max-width:760px){
  .stats dl{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats dl>div:nth-child(3){border-left:0}
  .stats dl>div:nth-child(n+3){border-top:1px solid var(--line)}
}
</style>

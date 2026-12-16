<script setup>
import { jobs, education } from '../data.js'
</script>

<template>
  <section id="experience" class="band exp" aria-labelledby="exp-h">
    <div class="wrap cols">
      <div>
        <h2 id="exp-h">Experience</h2>
        <ol class="jobs">
          <li v-for="j in jobs" :key="j.title" :class="{ cur: j.current }">
            <p class="when">{{ j.when }}</p>
            <h3>{{ j.title }}</h3>
            <p class="where">{{ j.where }}</p>
            <ul><li v-for="p in j.points" :key="p">{{ p }}</li></ul>
          </li>
        </ol>
      </div>
      <div>
        <h2 class="edu-h">Education</h2>
        <ul class="edu">
          <li v-for="e in education" :key="e.title">
            <p class="when">{{ e.when }}</p>
            <h3>{{ e.title }}</h3>
            <p class="where">{{ e.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style>
.exp{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.exp .cols{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(36px,6vw,88px)}
.jobs{list-style:none;margin:28px 0 0;padding:0}
.jobs>li{position:relative;padding:0 0 30px 26px;border-left:2px solid var(--line)}
.jobs>li:last-child{padding-bottom:0}
.jobs>li::before{content:"";position:absolute;left:-7px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--surface);border:2px solid #5d6f7d}
.jobs>li.cur::before{background:var(--accent);border-color:var(--accent)}
.when{font-size:13.5px;font-weight:600;color:var(--soft)}
.exp h3{font-size:20px;margin-top:4px;line-height:1.25}
.where{color:var(--soft);font-size:15px}
.jobs ul{margin:10px 0 0;padding-left:18px;display:grid;gap:5px;font-size:15.5px}
.edu-h{font-size:clamp(24px,2.4vw,30px)}
.edu{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:22px}
.edu li{padding-bottom:22px;border-bottom:1px solid var(--line)}
.edu li:last-child{border-bottom:0;padding-bottom:0}
@media (max-width:860px){.exp .cols{grid-template-columns:1fr}}
</style>

<script setup>
import { ref, computed, inject } from 'vue'

const props = defineProps({ study: Object })
const openShot = inject('openShot')
const active = ref(0)
const shot = computed(() => props.study.shots[active.value])
</script>

<template>
  <article class="case" :id="study.id" :aria-labelledby="`${study.id}-h`">
    <div class="stage">
      <div class="chrome" aria-hidden="true">
        <span></span><span></span><span></span>
        <b>{{ study.title }} · {{ shot.label }}</b>
      </div>
      <button class="screen" :class="{ tall: shot.tall }" type="button" @click="openShot(shot)"
        :aria-label="`View full size: ${shot.alt}`">
        <img :src="shot.src" :width="shot.w" :height="shot.h" :alt="shot.alt" loading="lazy" decoding="async">
      </button>
      <div class="thumbs" role="tablist" :aria-label="`${study.title} screens`">
        <button v-for="(s, i) in study.shots" :key="s.src" type="button" role="tab"
          :aria-selected="i === active" :class="{ on: i === active }" @click="active = i">
          {{ s.label }}
        </button>
      </div>
    </div>
    <div class="text">
      <div class="lead">
      <div class="meta">
        <span class="pill" :class="{ live: study.status === 'Live' }"><span v-if="study.status === 'Live'" class="dot" aria-hidden="true"></span>{{ study.status }}</span>
        <span>{{ study.company }} · {{ study.when }}</span>
      </div>
      <h3 :id="`${study.id}-h`">{{ study.title }}</h3>
      <p class="sum">{{ study.summary }}</p>
      <a v-if="study.link" class="visit" :href="study.link.href" target="_blank" rel="noopener">Visit {{ study.link.label }} ↗</a>
      </div>
      <div class="detail">
      <h4>What I did</h4>
      <ul class="did">
        <li v-for="d in study.did" :key="d">{{ d }}</li>
      </ul>
      <ul class="tags"><li v-for="t in study.tags" :key="t">{{ t }}</li></ul>
      </div>
    </div>
  </article>
</template>

<style>
.case{padding:clamp(40px,6vw,72px) 0;border-top:1px solid var(--line)}
.case:first-of-type{border-top:0;padding-top:0}
.stage{background:var(--deep);border-radius:20px;padding:0 16px 16px;border:1px solid var(--deep-line);box-shadow:0 24px 60px rgba(0,0,0,.5)}
.chrome{display:flex;align-items:center;gap:7px;height:42px;padding:0 4px}
.chrome span{width:10px;height:10px;border-radius:50%;background:#2a3d4d}
.chrome b{margin-left:10px;font-weight:500;font-size:13.5px;color:var(--deep-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.screen{display:grid;place-items:center;width:100%;aspect-ratio:16/9;padding:0;border:0;border-radius:10px;background:#05090d;cursor:zoom-in;overflow:hidden}
.screen img{width:100%;height:100%;object-fit:cover;object-position:top left}
.screen.tall img{width:auto;height:100%;object-fit:contain}
.thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.thumbs button{font:600 14px Inter,sans-serif;padding:9px 14px;border-radius:9px;border:1px solid var(--deep-line);background:var(--deep-2);color:var(--deep-soft);cursor:pointer}
.thumbs button:hover{color:#fff}
.thumbs button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.case .text{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(28px,5vw,64px);margin-top:clamp(28px,3.5vw,40px)}
.case .meta{display:flex;align-items:center;flex-wrap:wrap;gap:10px;font-size:14px;color:var(--soft)}
.case h3{font-size:clamp(28px,3vw,38px);line-height:1.08;margin-top:14px}
.sum{margin-top:14px;color:var(--soft);font-size:17px}
.case h4{margin:0 0 10px;font-size:14px;font-weight:700;color:var(--ink)}
.did{margin:0 0 20px;padding:0;list-style:none;display:grid;gap:10px}
.did li{position:relative;padding-left:20px;font-size:15.5px}
.did li::before{content:"";position:absolute;left:2px;top:.62em;width:8px;height:8px;border-radius:2px;background:var(--accent)}
.visit{display:inline-block;margin-top:18px;font-weight:600;color:var(--accent);text-decoration:none}
.visit:hover{text-decoration:underline}
@media (max-width:860px){.case .text{grid-template-columns:1fr}}
</style>

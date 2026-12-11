<script setup>
import { jobs } from '../data.js'
import BlockIcon from './BlockIcon.vue'

// Turn "bot.sm7x.com" and "sm7x.com" mentions into links without v-html.
const parts = (text) => text.split(/(sm7x\.com)/).map((t, i, all) =>
  t === 'sm7x.com' && !all[i - 1]?.endsWith('bot.') ? { link: 'https://sm7x.com', t } : { t })
</script>

<template>
  <section id="experience" class="band">
    <div class="wrap xp">
      <div class="head">
        <h2>Experience</h2>
        <p class="intro">Six years at one blockchain company, moving from contracts into exchange QA, then leading the technical side of a crypto affiliate network.</p>
      </div>
      <div class="tl">
        <div v-for="j in jobs" :key="j.when" class="job">
          <BlockIcon class="blk" :now="!!j.current" />
          <div class="when">{{ j.when }}</div>
          <h3>{{ j.title }}</h3>
          <div class="where">{{ j.where }}</div>
          <ul>
            <li v-for="p in j.points" :key="p">
              <template v-for="(bit, i) in parts(p)" :key="i">
                <a v-if="bit.link" :href="bit.link" rel="noopener">{{ bit.t }}</a>
                <template v-else>{{ bit.t }}</template>
              </template>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.xp{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px}
.xp .head{position:sticky;top:110px;align-self:start}
.job{position:relative;padding:0 0 44px 44px;border-left:2px dashed var(--line);margin-left:13px}
.job:last-child{padding-bottom:0;border-left-color:transparent}
.job .blk{position:absolute;left:-15px;top:2px;width:28px;height:28px}
.job .when{font-size:14px;font-weight:600;color:var(--soft)}
.job h3{font-size:24px;margin:4px 0 2px;line-height:1.2}
.job .where{font-weight:500}
.job ul{margin:14px 0 0;padding:0;list-style:none}
.job li{padding:8px 0;border-top:1px solid var(--line)}
@media (max-width:900px){.xp{grid-template-columns:1fr;gap:36px}.xp .head{position:static}}
</style>

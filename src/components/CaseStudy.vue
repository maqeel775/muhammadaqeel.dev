<script setup>
import { computed, ref } from 'vue'
import Report from './Report.vue'
import Icon from './Icon.vue'
import Blocks from './Blocks.vue'
const props=defineProps({ project:Object })
defineEmits(['close'])
const index=ref(0), zoom=ref(), copied=ref(false), fallback=ref('')
const shot=computed(()=>props.project.shots[index.value])
async function share(){
  try{
    await navigator.clipboard.writeText(location.href)
    copied.value=true
    setTimeout(()=>{ copied.value=false },2300)
  }catch{ fallback.value=location.href }
}
</script>
<template>
  <article>
    <div class="bar">
      <div class="eyebrow">{{project.category}}</div>
      <button @click="share"><Icon :name="copied?'check':'copy'"/> {{copied?'Copied':'Copy link'}}</button>
      <button class="x" autofocus aria-label="Close project" @click="$emit('close')"><Icon name="close"/></button>
    </div>
    <input v-if="fallback" aria-label="Project link" :value="fallback" readonly @focus="$event.target.select()">
    <div class="detail">
      <div class="eyebrow">{{project.company}} {{project.when?' / '+project.when:''}}</div>
      <h2 id="project-title">{{project.title}}<span>.</span></h2>
      <p>{{project.summary}}</p>
      <div v-if="project.report">
        <p class="notice"><b>Interactive reconstruction</b> of my Power BI work using sample data. Select a metric, week or {{project.report==='logistics'?'department':'support agent'}} to explore the report.</p>
        <Report :type="project.report"/>
      </div>
      <div v-else-if="project.shots">
        <button class="gallery" :class="project.theme" @click="zoom.showModal()" aria-label="Enlarge screenshot">
          <img :src="'/'+shot.src" :alt="shot.alt" :class="{portrait:shot.tall}"><Icon name="expand"/>
        </button>
        <div class="filters"><button v-for="(s,i) in project.shots" :key="s.src" :aria-pressed="index===i" @click="index=i">{{s.label}}</button></div>
        <dialog class="zoom" ref="zoom" aria-label="Enlarged screenshot" @click="zoom.close()">
          <button class="x" aria-label="Close image"><Icon name="close"/></button>
          <img :src="'/'+shot.src" :alt="shot.alt">
        </dialog>
      </div>
      <div v-else class="stage sand"><Blocks/></div>
      <h3>My contribution</h3>
      <ul><li v-for="point in project.did" :key="point">{{point}}</li></ul>
      <div class="tags"><span v-for="tag in project.tags" :key="tag">{{tag}}</span></div>
      <a v-if="project.link" class="btn dark" target="_blank" rel="noopener" :href="project.link.href">{{project.link.label}} <Icon name="out"/></a>
    </div>
  </article>
</template>

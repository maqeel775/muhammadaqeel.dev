<script setup>
import { computed, onMounted, onUnmounted, ref, nextTick } from 'vue'
import { projects } from '../data'
import { goToSection, consumeFragment } from '../navigation'
import Report from './Report.vue'
import CodeView from './CodeView.vue'
import Icon from './Icon.vue'
import CaseStudy from './CaseStudy.vue'
const categories = ['All', 'Data science', 'Trading & QA', 'Blockchain']
const filter = ref('All'), selected = ref(), modal = ref()
const visible = computed(()=>projects.filter(p=> filter.value==='All'||p.category===filter.value))
const initialTitle = document.title
function open(project) {
  history.pushState({ project: project.id }, '', '/')
  sync()
}
function close() {
  if (history.state?.project) history.back()
  else {
    show()
    goToSection('work')
  }
}
async function show(item) {
  document.title = item ? item.title+' | Muhammad Aqeel' : initialTitle
  if (!item) modal.value.close()
  selected.value = item
  if (item) {
    await nextTick()
    if (!modal.value.open) modal.value.showModal()
    modal.value.scrollTop = 0
  }
}
function sync() {
  if (location.hash) {
    const id = consumeFragment()
    const item = projects.find(p => p.id === id)
    show(item)
    if (!item) goToSection(id, true)
    return
  }
  show(projects.find(p => p.id === history.state?.project))
}
onMounted(() => {
  // Initial loads (including refresh) start at the homepage unless a legacy link was supplied.
  if (location.hash) sync()
  else {
    consumeFragment()
    goToSection('home', true)
  }
  window.addEventListener('popstate', sync)
  window.addEventListener('hashchange', onHashChange)
})
function onHashChange() {
  if (location.hash) sync()
}
onUnmounted(() => {
  window.removeEventListener('popstate', sync)
  window.removeEventListener('hashchange', onHashChange)
})
</script>
<template>
  <section id="work" class="wrap section">
    <div class="worktop">
      <h2>Selected work<span>.</span></h2>
      <div class="filters" role="group" aria-label="Filter projects">
        <button v-for="c in categories" :key="c" :aria-pressed="filter===c" @click="filter=c">{{c}}</button>
      </div>
    </div>
    <div class="grid">
      <a v-for="p in visible" :key="p.id" class="project" href="/" :data-project="p.id" aria-haspopup="dialog" @click.prevent="open(p)">
        <div class="stage" :class="p.theme" aria-hidden="true">
          <img v-if="p.shots" :src="'/'+p.shots[0].src" alt="" loading="lazy">
          <Report v-else-if="p.report" :type="p.report" preview/>
          <CodeView v-else/>
        </div>
        <div class="eyebrow">{{p.category}} <i/> {{p.report?'Power BI':p.company}}</div>
        <h3>{{p.title}} <Icon name="out"/></h3>
        <p>{{p.caption}}</p>
      </a>
    </div>
  </section>
  <dialog ref="modal" @cancel.prevent="close" @click.self="close" aria-labelledby="project-title">
    <CaseStudy v-if="selected" :key="selected.id" :project="selected" @close="close"/>
  </dialog>
</template>

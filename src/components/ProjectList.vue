<script setup>
import { projects } from '../data.js'
import ProjectIcon from './ProjectIcon.vue'
</script>

<template>
  <section class="band alt more">
    <div class="wrap">
      <h2>More projects</h2>
      <p class="intro">Six years at Interware covered a lot of ground. Open any project to see what I did.</p>
      <div class="list">
        <details v-for="p in projects" :key="p.title" class="item">
          <summary>
            <ProjectIcon :name="p.icon" />
            <div>
              <h3>{{ p.title }}</h3>
              <div class="meta">{{ p.meta }}</div>
              <p class="short">{{ p.short }}</p>
            </div>
            <span class="plus" aria-hidden="true"></span>
          </summary>
          <div class="detail">
            <div v-for="d in p.details" :key="d.h"><h4>{{ d.h }}</h4><p>{{ d.p }}</p></div>
            <p class="stack"><b>Tools:</b> {{ p.tools }}</p>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style>
.list{margin-top:40px;border-top:2px solid var(--ink)}
.item{border-bottom:1px solid var(--line)}
.item summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:56px minmax(0,1fr) 44px;gap:20px;align-items:start;padding:26px 0}
.item summary::-webkit-details-marker{display:none}
.item h3{font-size:22px;line-height:1.25;margin:2px 0 0}
.item .meta{color:var(--soft);font-size:15px;margin-top:2px}
.item .short{margin:10px 0 0;max-width:70ch}
.plus{width:44px;height:44px;border-radius:50%;border:2px solid var(--ink);display:grid;place-items:center;font-size:20px;font-weight:600;transition:background .2s}
.plus::before{content:"+";transition:transform .25s}
.item[open] .plus{background:var(--accent);border-color:var(--accent);color:#fff}
.item[open] .plus::before{transform:rotate(45deg)}
.item summary:hover h3{color:var(--accent)}
.detail{padding:0 0 30px 76px;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px 36px}
.detail h4{margin:0 0 4px;font-size:15px}
.detail p{margin:0;color:var(--soft);font-size:15.5px}
.stack{grid-column:1/-1;font-size:14.5px;color:var(--soft)}
.stack b{color:var(--ink)}
@media (max-width:640px){.item summary{grid-template-columns:minmax(0,1fr) 44px;gap:14px}.item h3{font-size:20px}.ico{display:none}.detail{padding-left:0}}
</style>

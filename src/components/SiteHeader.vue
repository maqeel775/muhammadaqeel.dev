<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile, nav, cvs } from '../data.js'

const open = ref(false)
const close = () => { open.value = false }
const onKey = (e) => { if (e.key === 'Escape') close() }
const wide = window.matchMedia('(min-width: 821px)')
const onWide = (e) => { if (e.matches) close() }
onMounted(() => { document.addEventListener('keydown', onKey); wide.addEventListener('change', onWide) })
onBeforeUnmount(() => { document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide) })
</script>

<template>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="#main" :aria-label="`${profile.name}, home`">
        <span class="mono" aria-hidden="true">MA</span>
        <span>{{ profile.name }}</span>
      </a>
      <nav class="nav" aria-label="Main">
        <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
        <a class="btn acc" :href="cvs[0].file" download>Download CV</a>
      </nav>
      <button class="menu-btn" type="button" :aria-expanded="open" aria-controls="mnav"
        :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
        <svg v-if="!open" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <svg v-else viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <nav id="mnav" class="mnav" :class="{ open }" aria-label="Mobile">
      <a v-for="item in nav" :key="item.href" :href="item.href" @click="close">{{ item.label }}</a>
      <a class="btn acc" :href="cvs[0].file" download @click="close">Download CV</a>
    </nav>
  </header>
</template>

<style>
.top{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:66px;gap:16px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:"Space Grotesk";font-weight:600;font-size:17px}
.mono{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:var(--accent);color:#fff;font-size:13px;letter-spacing:.02em}
.nav{display:flex;gap:28px;align-items:center;font-size:15px;font-weight:500}
.nav a:not(.btn){text-decoration:none;color:var(--soft)}
.nav a:not(.btn):hover{color:var(--ink)}
.nav .btn{min-height:40px}
.menu-btn{display:none;width:44px;height:44px;border-radius:10px;border:1.5px solid #364856;background:transparent;color:var(--ink);cursor:pointer;place-items:center}
.menu-btn svg{width:20px;height:20px}
.mnav{display:none}
@media (max-width:820px){
  .nav{display:none}.menu-btn{display:grid}
  .top .wrap{height:60px}
  .mnav.open{display:grid;gap:2px;padding:6px max(5vw,20px) 18px;border-top:1px solid var(--line)}
  .mnav a:not(.btn){display:block;padding:12px 2px;font-size:17px;font-weight:500;text-decoration:none;border-bottom:1px solid var(--line)}
  .mnav .btn{margin-top:12px}
}
</style>

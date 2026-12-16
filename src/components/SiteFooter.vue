<script setup>
import { profile, nav } from '../data.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <p>© {{ year }} {{ profile.name }} · {{ profile.location }}</p>
      <nav aria-label="Footer">
        <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
        <a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="profile.github" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </footer>
</template>

<style>
.foot{background:var(--deep);color:var(--deep-soft);border-top:1px solid var(--deep-line);font-size:14px}
.foot .wrap{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:22px;padding-bottom:22px}
.foot nav{display:flex;flex-wrap:wrap;gap:18px}
.foot a{text-decoration:none}
.foot a:hover{color:#fff}
</style>

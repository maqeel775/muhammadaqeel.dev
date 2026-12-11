<script setup>
import { education } from '../data.js'
</script>

<template>
  <section id="education" class="band">
    <div class="wrap">
      <h2>Education and certificates</h2>
      <div class="edu">
        <div v-for="e in education" :key="e.title" class="card">
          <div class="yr">{{ e.when }}</div>
          <h3>{{ e.title }}</h3>
          <p>{{ e.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.edu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:40px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px}
.card .yr{font-family:"Space Grotesk";font-weight:600;color:var(--accent);font-size:15px}
.card h3{font-size:20px;margin:6px 0 4px;line-height:1.25}
.card p{margin:0;color:var(--soft);font-size:15.5px}
@media (max-width:860px){.edu{grid-template-columns:1fr}}
</style>

<script setup>
import { profile, cvs } from '../data.js'
</script>

<template>
  <section id="contact" class="band contact" aria-labelledby="contact-h">
    <div class="wrap grid">
      <div>
        <h2 id="contact-h">Hiring for exchange QA, a trading product or a dashboard?</h2>
        <p class="intro">I reply within a day, usually faster on WhatsApp. Open to remote roles and contract work.</p>
        <div class="ctas">
          <a class="btn acc" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          <a class="btn ghost" :href="profile.whatsapp" target="_blank" rel="noopener">WhatsApp {{ profile.phone }}</a>
          <a class="btn ghost" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </div>
      <div class="cvbox">
        <h3>Download a CV</h3>
        <p>Pick the version that fits the role.</p>
        <ul>
          <li v-for="c in cvs" :key="c.file"><a :href="c.file" download>{{ c.label }} <span aria-hidden="true">↓</span></a></li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style>
.contact{background:var(--deep);color:var(--deep-ink)}
.contact .grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(32px,5vw,72px);align-items:center}
.contact .intro{color:var(--deep-soft)}
.contact .ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.contact .btn.ghost{color:#fff;border-color:#364856}
.contact .btn.ghost:hover{border-color:#fff}
.cvbox{background:var(--deep-2);border:1px solid var(--deep-line);border-radius:var(--r);padding:24px}
.cvbox h3{font-size:20px}
.cvbox p{color:var(--deep-soft);font-size:14.5px;margin-top:4px}
.cvbox ul{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}
.cvbox a{display:flex;justify-content:space-between;padding:12px 14px;border-radius:10px;background:var(--surface-2);text-decoration:none;font-weight:600;font-size:15px}
.cvbox a:hover{background:#1f3240}
@media (max-width:860px){.contact .grid{grid-template-columns:1fr}}
</style>

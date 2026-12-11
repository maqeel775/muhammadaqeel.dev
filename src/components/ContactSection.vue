<script setup>
import { profile, cvs } from '../data.js'

const [user, host] = profile.email.split('@')
</script>

<template>
  <section id="contact" class="contact">
    <div class="wrap">
      <h2>Let's build something together</h2>
      <p class="intro">Looking for remote roles in blockchain development, exchange QA or technical business analysis. I usually reply within a day.</p>
      <a class="mail" :href="`mailto:${profile.email}`">{{ user }}<wbr>@{{ host }}</a>
      <div class="links">
        <a class="btn" :href="profile.linkedin" rel="noopener">LinkedIn</a>
        <a v-for="c in cvs" :key="c.file" class="btn ghost" :href="c.file" download>{{ c.label }}</a>
      </div>
    </div>
  </section>
</template>

<style>
.contact{background:var(--accent);color:#fff;padding:clamp(64px,8vw,112px) 0}
.contact h2{color:#fff}
.contact .intro{color:#e3e9ff}
.mail{display:inline-block;margin-top:34px;font-family:"Space Grotesk";font-weight:600;font-size:clamp(20px,4.6vw,56px);letter-spacing:-.02em;color:#fff;text-decoration:none;border-bottom:4px solid #06222e;line-height:1.2}
.mail:hover{color:#06222e}
.links{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.contact .btn{background:#06222e;border-color:#06222e;color:#fff}
.contact .btn.ghost{background:transparent;border-color:#fff;color:#fff}
.contact .btn.ghost:hover{background:#fff;color:#06222e}
@media (max-width:600px){.links{display:grid;grid-template-columns:1fr}.links .btn{justify-content:center}.contact .intro{font-size:17px}}
</style>

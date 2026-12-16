<script setup>
import { profile, cvs } from '../data.js'
</script>

<template>
  <section class="hero">
    <div class="wrap grid">
      <div class="copy">
        <span class="pill live"><span class="dot" aria-hidden="true"></span>Open to remote roles</span>
        <p class="kicker">{{ profile.title }}</p>
        <h1>I build and test the products crypto traders use every day.</h1>
        <p class="lede">
          Exchange QA, trading bots, BD dashboards and smart contracts. Six years across crypto exchanges,
          a CFD broker platform and Web3, now {{ profile.now }}.
        </p>
        <div class="ctas">
          <a class="btn acc" href="#work">See my work</a>
          <a class="btn" :href="`mailto:${profile.email}`">Email me</a>
          <a class="btn ghost" :href="profile.whatsapp" target="_blank" rel="noopener">WhatsApp</a>
        </div>
        <p class="hero-where">
          {{ profile.location }} · {{ profile.timezone }}
        </p>
      </div>
      <figure class="portrait">
        <img :src="profile.photo" width="720" height="720" :alt="`Portrait of ${profile.name}`" fetchpriority="high">
        <figcaption class="ticket">
          <span class="lbl">Now</span>
          <strong>{{ profile.now }}</strong>
          <span class="sub">BD Workspace and trading bot, both live</span>
          <a :href="cvs[0].file" download>Download CV</a>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style>
.hero{padding:clamp(48px,7vw,96px) 0 clamp(40px,5vw,64px)}
.hero .grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);gap:clamp(32px,5vw,72px);align-items:center}
.kicker{margin-top:22px;font-weight:600;color:var(--accent);font-size:15.5px}
.hero h1{font-size:clamp(38px,5.2vw,64px);line-height:1.02;margin-top:10px}
.lede{margin-top:20px;font-size:clamp(17px,1.5vw,19px);color:var(--soft);max-width:54ch}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.hero-where{margin-top:22px;font-size:14.5px;color:var(--soft)}
.portrait{position:relative;margin:0;justify-self:end;width:min(100%,420px)}
.portrait img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:22px;border:1px solid var(--line)}
.ticket{position:absolute;left:-36px;bottom:-34px;display:grid;gap:2px;background:var(--surface-2);border:1px solid #2c3f4d;color:var(--deep-ink);padding:14px 18px;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.45);max-width:290px}
.ticket .lbl{font-size:12px;font-weight:600;color:var(--up)}
.ticket strong{font-family:"Space Grotesk";font-size:17px}
.ticket .sub{font-size:13.5px;color:var(--deep-soft)}
.ticket a{margin-top:6px;font-size:13.5px;font-weight:600;color:#fff}
@media (max-width:860px){
  .hero .grid{grid-template-columns:1fr}
  .portrait{justify-self:start;width:min(100%,360px);margin-bottom:28px}
  .ticket{left:auto;right:12px;bottom:-30px}
}
</style>

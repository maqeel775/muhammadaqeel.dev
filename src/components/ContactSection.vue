<script setup>
import { goToSection } from '../navigation'
import { profile, cvs } from '../data'
import Icon from './Icon.vue'
</script>
<template>
  <footer id="contact">
    <div class="wrap">
      <div class="split">
        <div>
          <div class="availability"><span class="status"></span> Available for work</div>
          <h2>Get in touch<span>.</span></h2>
          <a class="email" :href="'mailto:'+profile.email">{{profile.email}} <Icon name="out"/></a>
          <div class="socials"><a v-for="(url,key) in {LinkedIn:profile.linkedin,GitHub:profile.github,WhatsApp:profile.whatsapp}" :key="key" target="_blank" rel="noopener" :href="url">{{key}} <Icon name="out"/></a></div>
        </div>
        <div class="cvlist">
          <div class="eyebrow">Download CV · PDF</div>
          <a v-for="c in cvs" :key="c.file" :href="'/'+c.file" download>{{c.label}} <Icon name="download"/></a>
        </div>
      </div>
      <div class="bottom"><span>© {{new Date().getFullYear()}} Muhammad Aqeel</span><a href="/" @click.prevent="goToSection('home')">Back to top <Icon name="down"/></a></div>
    </div>
  </footer>
</template>

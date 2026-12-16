<script setup>
import { goToSection } from '../navigation'
import Terrain from './Terrain.vue'
import Icon from './Icon.vue'
</script>
<template>
  <section class="hero wrap" aria-labelledby="name">
    <div class="intro">
      <div class="availability"><span class="status"></span> Available for work <span class="divider"></span> Lahore, PK</div>
      <h1 id="name">Muhammad<br>Aqeel<span>.</span></h1>
      <p class="role">Blockchain Developer <i/> QA Engineer <i/> Data Analyst</p>
      <p class="summary">I build and test trading platforms, write smart contracts, and turn operational data into dashboards people can act on.</p>
      <div class="actions">
        <a href="/" @click.prevent="goToSection('work')" class="btn dark">View projects <Icon name="down"/></a>
        <a href="/" @click.prevent="goToSection('contact')" class="btn outline">Get in touch <Icon name="out"/></a>
      </div>
    </div>
    <Terrain/>
  </section>
</template>

<script setup>
import { goToSection } from './navigation'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StatsStrip from './components/StatsStrip.vue'
import WorkSection from './components/WorkSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>
<template>
  <div id="home">
    <a class="skip" href="/" @click.prevent="goToSection('work')">Skip to projects</a>
    <SiteHeader/>
    <main>
      <HeroSection/>
      <StatsStrip/>
      <WorkSection/>
      <ExperienceSection/>
      <SkillsSection/>
    </main>
    <ContactSection/>
  </div>
</template>

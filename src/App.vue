<script setup>
import { ref, provide } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StatsStrip from './components/StatsStrip.vue'
import ServicesSection from './components/ServicesSection.vue'
import CaseStudy from './components/CaseStudy.vue'
import MoreWork from './components/MoreWork.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ShotViewer from './components/ShotViewer.vue'
import { caseStudies } from './data.js'

// One full-size image viewer for the whole page.
const viewing = ref(null)
provide('openShot', (shot) => { viewing.value = shot })
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <HeroSection />
    <StatsStrip />
    <ServicesSection />
    <section id="work" class="band work">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <h2>Selected work</h2>
            <p class="intro">Real screens from products I built and tested. Click any screenshot to see it full size. Client names, account numbers and keys are blurred.</p>
          </div>
        </div>
        <CaseStudy v-for="c in caseStudies" :key="c.id" :study="c" />
      </div>
    </section>
    <MoreWork />
    <ExperienceSection />
    <SkillsSection />
    <ContactSection />
  </main>
  <SiteFooter />
  <ShotViewer :shot="viewing" @close="viewing = null" />
</template>

<style>
.skip{position:absolute;left:-9999px;top:8px;z-index:50;background:var(--ink);color:#fff;padding:10px 14px;border-radius:8px}
.skip:focus{left:12px}
.work{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
</style>

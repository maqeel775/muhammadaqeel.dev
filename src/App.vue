<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import FactTicker from './components/FactTicker.vue'
import FeaturedWork from './components/FeaturedWork.vue'
import ProjectList from './components/ProjectList.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillLayers from './components/SkillLayers.vue'
import EducationSection from './components/EducationSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main id="top">
    <HeroSection />
    <FactTicker />
    <FeaturedWork />
    <ProjectList />
    <ExperienceSection />
    <SkillLayers />
    <EducationSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import { goToSection } from '../navigation'
import { ref, onMounted, onUnmounted } from 'vue'
import { nav, cvs } from '../data'
import Icon from './Icon.vue'
const menu = ref(false), cv = ref(false), head = ref(), trigger = ref(), burger = ref()
function close() { menu.value = cv.value = false }
function outside(e) { if (!head.value.contains(e.target)) close() }
function escape() { (cv.value ? trigger : burger).value.focus(); close() }
onMounted(() => document.addEventListener('pointerdown', outside))
onUnmounted(() => document.removeEventListener('pointerdown', outside))
</script>
<template>
  <header ref="head" @keydown.esc="escape" @focusout="e => { if(e.relatedTarget) outside({target:e.relatedTarget}) }">
    <div class="wrap top">
      <a class="brand" href="/" aria-label="Muhammad Aqeel home" @click.prevent="close(); goToSection('home')"><img src="../../favicon.svg" alt="" width="62" height="34"></a>
      <nav id="nav" :class="{ open: menu }" aria-label="Main">
        <a v-for="item in nav" :key="item.section" href="/" @click.prevent="close(); goToSection(item.section)">{{ item.label }}</a>
      </nav>
      <div class="downloads">
        <button class="btn outline" ref="trigger" type="button" aria-controls="cv-menu" :aria-expanded="cv" @click="cv=!cv; menu=false">Download CV <Icon name="download"/></button>
        <div v-show="cv" class="menu" id="cv-menu">
          <a v-for="c in cvs" :key="c.file" :href="'/'+c.file" download @click="close">{{ c.label }}<Icon name="down"/></a>
        </div>
      </div>
      <button class="burger" ref="burger" aria-controls="nav" :aria-label="menu?'Close navigation':'Open navigation'" :aria-expanded="menu" @click="menu=!menu;cv=false"><Icon :name="menu?'close':'menu'"/></button>
    </div>
  </header>
</template>

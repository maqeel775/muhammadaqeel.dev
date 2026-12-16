<script setup>
import { skills, education } from '../data'
</script>
<template>
  <section class="wrap split section" id="skills">
    <div>
      <h2>Skills<span>.</span></h2>
      <div class="education">
        <div class="eyebrow">Education &amp; credentials</div>
        <div v-for="e in education" :key="e.title"><b>{{e.title}}</b><p>{{e.text}} {{e.when!=='Certificates'?' · '+e.when:''}}</p></div>
      </div>
    </div>
    <div>
      <details v-for="(skill,i) in skills" :key="skill.name" :open="i===4">
        <summary>{{skill.name}} <Icon name="plus"/></summary>
        <div class="tags"><span v-for="tag in skill.tags" :key="tag">{{tag}}</span></div>
      </details>
    </div>
  </section>
</template>

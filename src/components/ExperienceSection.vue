<script setup>
import { jobs, profile } from '../data'
</script>
<template>
  <section class="wrap split section" id="experience">
    <div>
      <h2>Experience<span>.</span></h2>
      <img class="portrait-photo" :src="'/'+profile.photo" width="720" height="720" alt="Muhammad Aqeel" loading="lazy">
    </div>
    <div>
      <div v-for="j in jobs" :key="j.title" class="job">
        <div class="eyebrow"><span v-if="j.current" class="status"></span>{{j.when}}</div>
        <h3>{{j.title}}</h3>
        <b>{{j.where}}</b>
        <ul><li v-for="point in j.points" :key="point">{{point}}</li></ul>
      </div>
    </div>
  </section>
</template>

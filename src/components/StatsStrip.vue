<script setup>
import { stats } from '../data'
</script>
<template>
  <dl class="stats wrap"><div v-for="s in stats" :key="s.label"><dt>{{s.label}}</dt><dd>{{s.value}}</dd></div></dl>
</template>

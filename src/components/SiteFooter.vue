<script setup>
import { profile } from '../data.js'
</script>

<template>
  <footer>
    <div class="wrap">
      <span>{{ profile.name }}, {{ profile.location }}</span>
      <span>Built with Vue 3 and Vite</span>
    </div>
  </footer>
</template>

<style>
footer{background:#06222e;color:#9cc3d1;font-size:14px;padding:28px 0}
footer .wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
</style>

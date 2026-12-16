<script setup>
defineProps({ name: String })
const paths = {
  arrow:'M5 12h14m-6-6 6 6-6 6',
  out:'M5 19 19 5M6 5h13v13',
  down:'M12 3v17m-7-7 7 7 7-7',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  close:'M5 5l14 14M5 19 19 5',
  pin:'M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  menu:'M2 8h20M2 16h20',
  copy:'M8 8h12v13H8zM4 16V3h12',
  check:'m4 12 5 5L20 6',
  expand:'M4 10V4h6m4 0h6v6m0 4v6h-6M4 14v6h6',
  blocks:'m12 2 9 5v10l-9 5-9-5V7zm0 20V12L3 7m9 5 9-5M7.5 4.5l9 5',
  qa:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
  chart:'M3 3v18h18M8 16V9m5 7V5m5 11v-4',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
  mail:'M3 5h18v14H3zM3 6l9 7 9-7',
  plus:'M4 12h16M12 4v16'
}
</script>
<template>
  <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">
    <path :d="paths[name]"/>
  </svg>
</template>

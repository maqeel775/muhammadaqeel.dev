<script setup>
// Small isometric block used as the logo and as timeline markers.
defineProps({ now: { type: Boolean, default: false } })
</script>

<template>
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <template v-if="now">
      <polygon points="16,2 29,9.5 16,17 3,9.5" fill="#d6e0ff" stroke="#06222e" />
      <polygon points="3,9.5 16,17 16,30 3,22.5" fill="var(--accent)" stroke="#06222e" />
      <polygon points="16,17 29,9.5 29,22.5 16,30" fill="#1a3fd1" stroke="#06222e" />
    </template>
    <template v-else>
      <polygon points="16,2 29,9.5 16,17 3,9.5" fill="var(--c-top)" stroke="var(--c-stroke)" />
      <polygon points="3,9.5 16,17 16,30 3,22.5" fill="var(--c-left)" stroke="var(--c-stroke)" />
      <polygon points="16,17 29,9.5 29,22.5 16,30" fill="var(--c-right)" stroke="var(--c-stroke)" />
    </template>
  </svg>
</template>

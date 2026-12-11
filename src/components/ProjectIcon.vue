<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg class="ico" viewBox="0 0 56 56" aria-hidden="true">
    <template v-if="name === 'exchange'">
      <rect class="a" x="6" y="10" width="44" height="36" rx="6" />
      <rect class="p" x="12" y="30" width="6" height="10" />
      <rect class="b" x="22" y="22" width="6" height="18" />
      <rect class="p" x="32" y="16" width="6" height="24" />
      <rect class="b" x="42" y="26" width="4" height="14" />
    </template>
    <template v-else-if="name === 'candles'">
      <rect class="a" x="6" y="10" width="44" height="36" rx="6" />
      <line x1="12" y1="34" x2="12" y2="20" class="s" /><rect class="b" x="9" y="23" width="6" height="8" />
      <line x1="24" y1="38" x2="24" y2="18" class="s" /><rect class="p" x="21" y="22" width="6" height="12" />
      <line x1="36" y1="30" x2="36" y2="14" class="s" /><rect class="p" x="33" y="17" width="6" height="9" />
      <rect class="b" x="42" y="20" width="5" height="10" />
    </template>
    <template v-else-if="name === 'network'">
      <circle class="p" cx="28" cy="12" r="6" />
      <circle class="a" cx="12" cy="40" r="6" />
      <circle class="a" cx="44" cy="40" r="6" />
      <circle class="b" cx="28" cy="34" r="5" />
      <path d="M28 18v11M24 37l-7 2M32 37l7 2" class="s" />
    </template>
    <template v-else-if="name === 'code'">
      <rect class="a" x="6" y="8" width="44" height="40" rx="6" />
      <path d="M18 20l-6 8 6 8M38 20l6 8-6 8" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M31 18l-6 20" class="s" stroke-width="2" stroke-linecap="round" />
    </template>
    <template v-else>
      <rect class="a" x="6" y="10" width="44" height="36" rx="6" />
      <circle cx="22" cy="28" r="9" fill="none" stroke="var(--c-right)" stroke-width="5" />
      <path d="M22 19a9 9 0 0 1 9 9" fill="none" stroke="var(--accent)" stroke-width="5" />
      <rect class="b" x="35" y="20" width="10" height="4" />
      <rect class="p" x="35" y="27" width="7" height="4" />
      <rect class="b" x="35" y="34" width="9" height="4" />
    </template>
  </svg>
</template>

<style>
.ico{width:56px;height:56px}
.ico .a{fill:var(--c-top);stroke:var(--c-stroke);stroke-width:1.5}
.ico .b{fill:var(--c-right);stroke:var(--c-stroke);stroke-width:1.5}
.ico .p{fill:var(--accent)}
.ico .s{stroke:var(--c-stroke);stroke-width:1.5;fill:none}
</style>

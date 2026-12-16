<script setup>
import { ref, watch, nextTick } from 'vue'
const props = defineProps({ shot: Object })
const emit = defineEmits(['close'])
const dlg = ref(null)

watch(() => props.shot, async (s) => {
  await nextTick()
  if (!dlg.value) return
  if (s && !dlg.value.open) dlg.value.showModal()
  if (!s && dlg.value.open) dlg.value.close()
})
</script>

<template>
  <dialog ref="dlg" class="viewer" @close="emit('close')" @click.self="emit('close')" aria-label="Screenshot">
    <template v-if="shot">
      <img :src="shot.src" :width="shot.w" :height="shot.h" :alt="shot.alt">
      <div class="bar">
        <span>{{ shot.label }}</span>
        <button type="button" @click="emit('close')">Close</button>
      </div>
    </template>
  </dialog>
</template>

<style>
.viewer{border:0;padding:0;background:transparent;max-width:min(1400px,94vw);max-height:92vh}
.viewer::backdrop{background:rgba(6,12,18,.82)}
.viewer img{max-width:min(1400px,94vw);max-height:84vh;width:auto;height:auto;border-radius:10px}
.viewer .bar{display:flex;justify-content:space-between;align-items:center;margin-top:10px;color:#e8eef3;font-size:14px}
.viewer .bar button{font:600 14px Inter,sans-serif;padding:8px 14px;border-radius:8px;border:1px solid #3a4b5a;background:#111f2b;color:#fff;cursor:pointer}
</style>

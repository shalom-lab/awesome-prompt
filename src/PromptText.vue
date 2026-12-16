<template>
  <div class="excerpt">
    <div ref="box" class="prompt-content" :class="{ expanded }" role="button" tabindex="0"
      :title="labels.copyHint" @keydown.enter="$emit('copy')" @keydown.space.prevent="$emit('copy')" @click="$emit('copy')">{{ text }}</div>
    <button v-if="long" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? labels.less : labels.more }}
      <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
const props = defineProps({ text: String, labels: Object })
defineEmits(['copy'])
const box = ref(null)
const expanded = ref(false)
const long = ref(false)
function measure() {
  if (box.value && !expanded.value) long.value = box.value.scrollHeight > box.value.clientHeight + 1
}
const observer = new ResizeObserver(measure)
onMounted(() => observer.observe(box.value))
onBeforeUnmount(() => observer.disconnect())
watch(() => props.text, () => {
  expanded.value = false
  measure()
}, { flush: 'post' })
</script>

<style scoped>
.excerpt { flex: 1; margin: 14px 0 18px; }
.excerpt .prompt-content { margin: 0; max-height: none; overflow: hidden; }
.excerpt .prompt-content:not(.expanded) { display: -webkit-box; -webkit-line-clamp: var(--preview-lines, 5); -webkit-box-orient: vertical; }
.excerpt button { padding: 0; background: none; border: none; color: var(--ink); font: 500 13px system-ui; cursor: pointer; display: flex; align-items: center; gap: 4px; margin-top: 6px; }
.excerpt svg { width: 14px; }
.excerpt button[aria-expanded=true] svg { transform: rotate(180deg); }
</style>

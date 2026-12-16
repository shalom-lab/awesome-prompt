<template>
  <dialog ref="dialog" class="delete-dialog social" aria-labelledby="social-title" @close="$emit('close')">
    <h2 id="social-title">{{ count ? labels.collection + ' · ' + count : labels.site }}</h2>
    <p>{{ labels.note }}</p>
    <input readonly :value="url" @focus="$event.target.select()" aria-label="URL">
    <footer>
      <button @click="dialog.close()">{{ labels.close }}</button>
      <a :href="'https://twitter.com/intent/tweet?url=' + encoded" target="_blank" rel="noopener noreferrer">X ↗</a>
      <a :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      <button v-if="native" @click="share">{{ labels.system }}</button>
      <button class="primary" @click="copy">{{ status || labels.link }}</button>
    </footer>
  </dialog>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const props = defineProps({ url: String, count: Number, labels: Object })
defineEmits(['close'])
const dialog = ref(null)
const encoded = encodeURIComponent(props.url)
const native = !!navigator.share
const status = ref('')
onMounted(() => dialog.value.showModal())
async function copy() {
  try {
    await navigator.clipboard.writeText(props.url)
    status.value = props.labels.done
  } catch {
    dialog.value.querySelector('input').select()
    status.value = props.labels.error
  }
}
async function share() {
  try {
    await navigator.share({ title: 'Awesome Prompts', url: props.url })
  } catch (error) {
    if (error.name !== 'AbortError') status.value = props.labels.error
  }
}
</script>

<style scoped>
.social footer { flex-wrap: wrap; justify-content: flex-start; gap: 12px; }
.social a { color: var(--ink); text-decoration: none; }
.social .primary { background: #305bc9; color: white; margin-left: auto; }
</style>

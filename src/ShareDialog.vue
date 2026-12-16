<template>
  <dialog ref="dialog" aria-labelledby="share-title" @close="$emit('close')">
    <form autocomplete="off" @submit.prevent="preview = true">
      <small>shalom-lab / awesome-prompt · GitHub Issues</small>
      <h2 id="share-title">{{ preview ? labels.preview : labels.edit }}</h2>
      <template v-if="!preview">
        <p>{{ labels.hint }}</p>
        <label>{{ labels.title }}<input v-model="title" required maxlength="80" pattern=".*\S.*" autofocus></label>
        <label>{{ labels.category }}<input v-model="category" required maxlength="40" pattern=".*\S.*" list="categories"></label>
        <datalist id="categories"><option v-for="item in categories" :key="item" :value="item" /></datalist>
        <label>{{ labels.keywords }}<input v-model="tags" maxlength="160"></label>
        <label v-for="(_, i) in content" :key="i">
          {{ labels.text }} {{ content.length > 1 ? i + 1 : '' }}
          <textarea v-model="content[i]" required :rows="content.length > 1 ? 3 : 6"></textarea>
        </label>
        <p v-if="body.length > 60000" role="alert">{{ labels.tooLong }}</p>
        <footer>
          <button type="button" @click="dialog.close()">{{ labels.cancel }}</button>
          <button class="primary" :disabled="content.some(item => !item.trim()) || body.length > 60000">{{ labels.next }}</button>
        </footer>
      </template>
      <template v-else>
        <p class="notice">{{ labels.warning }}</p>
        <strong>{{ subject }}</strong>
        <pre>{{ body }}</pre>
        <p>{{ long ? labels.long : labels.final }}</p>
        <label class="consent"><input type="checkbox" v-model="accepted">{{ labels.consent }}</label>
        <footer>
          <button type="button" @click="back">{{ labels.back }}</button>
          <button v-if="long" type="button" @click="copy" :disabled="!accepted">{{ copyState || labels.copy }}</button>
          <button type="button" class="primary" :disabled="!accepted" @click="open">{{ labels.open }}</button>
        </footer>
      </template>
    </form>
  </dialog>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'

const props = defineProps({ texts: Array, labels: Object, categories: Array })
defineEmits(['close'])
const dialog = ref(null)
const title = ref('')
const category = ref('')
const content = ref([...props.texts])
const tags = ref('')
const preview = ref(false)
const accepted = ref(false)
const copyState = ref('')
const subject = computed(() => '[Prompt] ' + title.value.trim())
const body = computed(() => {
  const keywords = [...new Set(tags.value.split(/[\s,，]+/u).map(k => k.trim()).filter(Boolean))]
  const records = content.value.map(prompt => ({ prompt, category: category.value.trim(), keywords }))
  const record = records.length === 1 ? records[0] : records
  return '    ' + JSON.stringify(record, null, 2).replaceAll('\n', '\n    ')
})
const endpoint = 'https://github.com/shalom-lab/awesome-prompt/issues/new?'
const url = computed(() => endpoint + new URLSearchParams({ title: subject.value, body: body.value }))
const long = computed(() => url.value.length > 7500)

onMounted(() => dialog.value.showModal())
function back() {
  preview.value = accepted.value = false
  copyState.value = ''
}
async function copy() {
  try {
    await navigator.clipboard.writeText(body.value)
    copyState.value = props.labels.copied
  } catch {
    copyState.value = props.labels.failed
  }
}
function open() {
  if (!accepted.value) return
  const target = long.value ? endpoint + new URLSearchParams({ title: subject.value }) : url.value
  window.open(target, '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
dialog {
  width: min(550px, 94vw);
  max-height: 90dvh;
  padding: 0;
  border: 1px solid var(--border-color);
  border-radius: 18px;
  background: var(--card-bg);
  color: var(--text-color);
  box-shadow: 0 20px 80px #101f4230;
}
dialog::backdrop { background: #10182880; }
form { padding: clamp(16px, 4vw, 28px); overflow-wrap: anywhere; }
h2 { margin: 6px 0 12px; font-size: 22px; }
p, small { color: var(--text-secondary); line-height: 1.6; font-size: 14px; }
label { font-weight: 600; font-size: 14px; display: block; margin-top: 14px; }
input:not([type=checkbox]), textarea, pre {
  display: block;
  width: 100%;
  padding: 10px;
  margin-top: 6px;
  border-radius: 8px;
  font: 14px/1.5 system-ui;
  color: inherit;
  border: 1px solid var(--border-color);
  background: var(--bg-color);
  resize: vertical;
}
pre { white-space: pre-wrap; max-height: 28vh; overflow: auto; font-family: monospace; }
.notice { border-left: 3px solid #d2911f; padding: 10px; background: #f7ac241a; color: inherit; }
.consent { display: flex; align-items: start; gap: 8px; }
footer { display: flex; flex-wrap: wrap; justify-content: end; gap: 8px; margin-top: 20px; }
button { cursor: pointer; border: 0; background: var(--tint); color: var(--ink); border-radius: 8px; padding: 11px 14px; font-weight: 600; }
.primary { background: #305bc9; color: white; }
button:disabled { opacity: .5; cursor: default; }
</style>

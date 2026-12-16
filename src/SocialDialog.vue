<template>
  <dialog ref="dialog" class="social" aria-labelledby="social-title" aria-describedby="social-note" @close="$emit('close')">
    <div class="heading">
      <h2 id="social-title">{{ count ? labels.collection + ' · ' + count : labels.site }}</h2>
      <button class="close" :aria-label="labels.close" :title="labels.close" @click="dialog.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
      </button>
    </div>
    <p id="social-note">{{ labels.note }}</p>
    <div class="link-row">
      <label class="address">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 14 4-4m-5 1-3 3a4 4 0 0 0 6 6l3-3m0-4 3-3a4 4 0 0 0-6-6L9 7"/></svg>
        <input ref="address" readonly :value="url" @focus="$event.target.select()" aria-label="URL">
      </label>
      <button class="primary" :class="{ copied }" @click="copy">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="copied" d="m5 12 4 4L19 6"/>
          <g v-else><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></g>
        </svg>
        <span aria-live="polite">{{ copied ? labels.done : labels.link }}</span>
      </button>
    </div>
    <p v-if="failed" role="alert">{{ labels.error }}</p>
    <footer>
      <a aria-label="X" title="X" :href="'https://twitter.com/intent/tweet?url=' + encoded" target="_blank" rel="noopener noreferrer">
        <svg class="x-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h5l13 18h-5zM21 3l-7.6 8.5M3 21l7.6-8.5"/></svg>
      </a>
      <a :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded" target="_blank" rel="noopener noreferrer">
        <svg class="linkedin" viewBox="0 0 24 24" aria-hidden="true"><rect width="22" height="22" x="1" y="1" rx="4" fill="#0a66c2"/><circle cx="6.6" cy="7" r="1.6" fill="white"/><path d="M6.6 11v7m5-7v7m0-4.6c0-4 6-4.5 6 0V18" stroke="white" stroke-linecap="square" stroke-width="2.6"/></svg>LinkedIn
      </a>
      <button v-if="native" @click="share">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M6 10H4v10h16V10h-2"/></svg>{{ labels.system }}
      </button>
    </footer>
  </dialog>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({ url: String, count: Number, labels: Object })
defineEmits(['close'])
const dialog = ref(null)
const address = ref(null)
const encoded = encodeURIComponent(props.url)
const native = typeof navigator.share === 'function'
const copied = ref(false)
const failed = ref(false)
let timer
onMounted(() => dialog.value.showModal())
onBeforeUnmount(() => clearTimeout(timer))

function manualCopy() {
  copied.value = false
  failed.value = true
  address.value?.select()
}
async function copy() {
  try {
    await navigator.clipboard.writeText(props.url)
    failed.value = false
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2000)
  } catch { manualCopy() }
}
async function share() {
  try {
    await navigator.share({ title: 'Awesome Prompts', url: props.url })
  } catch (error) {
    if (error.name !== 'AbortError') manualCopy()
  }
}
</script>

<style scoped>
.social {
  width: min(500px, calc(100vw - 28px));
  max-height: 90dvh;
  padding: 22px 24px 24px;
  background: var(--card-bg);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: 0 18px 60px #0f224533;
  font: 14px/1.55 system-ui, sans-serif;
}
.social::backdrop { background: #0d1b365c; backdrop-filter: blur(3px); }
.heading, .link-row, .address, button, a { display: flex; align-items: center; gap: 8px; }
.heading { justify-content: space-between; }
h2 { margin: 0; font-size: 20px; line-height: 1.35; }
p { margin: 6px 0 18px; color: var(--muted); }
p[role=alert] { margin: 8px 0 0; color: var(--ink); }
svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.linkedin { stroke: none; }
button, a {
  min-height: 40px;
  padding: 8px 12px;
  justify-content: center;
  color: inherit;
  background: transparent;
  font: 600 13px/1.35 system-ui;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
  overflow-wrap: anywhere;
}
.close { min-height: 30px; width: 30px; flex: none; padding: 0; margin-right: -5px; border: none; color: var(--muted); }
.close svg { width: 20px; height: 20px; }
button:hover, a:hover { color: var(--ink); background: var(--tint); }
.address { flex: 1; min-width: 0; height: 42px; padding: 0 11px; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 8px; color: var(--muted); }
.address:focus-within { border-color: var(--ink); }
input { width: 100%; min-width: 0; padding: 0; border: 0; outline: none; font: 13px system-ui; background: transparent; color: var(--text-color); text-overflow: ellipsis; }
.primary { min-height: 42px; background: #305bc9; color: white; border: none; padding-inline: 15px; }
.primary:hover { background: #244faf; color: white; }
.primary.copied { background: #147757; }
footer { display: grid; grid-auto-columns: 1fr; grid-auto-flow: column; gap: 9px; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 17px; }
@media (max-width: 460px) {
  .social { padding: 16px; }
  .link-row { flex-direction: column; align-items: stretch; }
  .address { flex: none; }
  footer { grid-template-columns: 1fr 1fr; grid-auto-flow: row; margin-top: 16px; padding-top: 14px; }
  footer button { grid-column: 1 / -1; }
}
</style>

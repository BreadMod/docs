<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

const { isDark } = useData()
const route = useRoute()

function mount() {
  const container = document.getElementById('giscus-container')
  if (!container) return
  container.innerHTML = ''

  const s = document.createElement('script')
  s.src = 'https://giscus.app/client.js'
  s.async = true
  s.crossOrigin = 'anonymous'

  const attrs: Record<string, string> = {
    'data-repo': 'BreadMod/docs',
    'data-repo-id': 'R_kgDOUhpy_w',
    'data-category': 'Comments',
    'data-category-id': 'DIC_kwDOUhpy_84DLCu1',
    'data-mapping': 'pathname',
    'data-strict': '1',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': isDark.value ? 'dark' : 'light',
    'data-lang': 'en',
    'data-loading': 'lazy',
  }
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v)

  const breakElement = document.createElement('br')

  container.appendChild(breakElement)
  container.appendChild(s)
}

onMounted(mount)

// Re-render on page navigation (VitePress is an SPA)
watch(() => route.path, mount)

// Sync theme without reloading the whole widget
watch(isDark, (dark) => {
  const frame = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  frame?.contentWindow?.postMessage(
    { giscus: { setConfig: { theme: dark ? 'dark' : 'light' } } },
    'https://giscus.app'
  )
})
</script>

<template>
  <div id="giscus-container" />
</template>
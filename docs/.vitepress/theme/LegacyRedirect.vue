<script setup lang="ts">
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
const props = defineProps<{ to: string; preserveAnchors?: string[] }>()
onMounted(() => { const original = window.location.hash.slice(1)
 const preserved = ['deltek', 'provectus', 'anthropic', 'deltek-exact-two-method-requirement', 'build-review-december-1-2026', 'checked-release-december-2-2026', 'improve-december-6-2026']
 if (props.preserveAnchors?.includes(original)) {
  window.location.replace(withBase(props.to + "#" + original))
  return
 }
 const to = props.to.startsWith('/overview.html') && preserved.includes(original) ? '/overview.html#' + original : props.to
 window.location.replace(withBase(to)) })
</script>
<template><p class="legacy-notice">This section is now part of the simplified site. <a :href="withBase(to)">Continue to the section →</a></p></template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
const props = defineProps<{ newPageTabs?: boolean }>()
const showTop = ref(false)
const updatedLinks = new Set<HTMLAnchorElement>()
let navObserver: MutationObserver | undefined

function setNewPageTargets(root: Element) {
 for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href]')) {
  if (link.hasAttribute('target') || link.hasAttribute('download')) continue
  const url = new URL(link.href, window.location.href)
  if (!['http:', 'https:'].includes(url.protocol)) continue
  if (url.origin === window.location.origin && url.pathname === window.location.pathname) continue
  link.target = '_blank'
  updatedLinks.add(link)
 }
}

function preparePageLinks() {
 if (!props.newPageTabs) return
 const main = document.querySelector('.vp-doc')
 if (main) setNewPageTargets(main)
 const nav = document.querySelector('.VPNav')
 if (nav) {
  setNewPageTargets(nav)
  navObserver = new MutationObserver(() => setNewPageTargets(nav))
  navObserver.observe(nav, { childList: true, subtree: true })
 }
}

function updateScroll() { showTop.value = window.scrollY > 400 }
function backToTop() {
 const heading = document.querySelector<HTMLElement>('.vp-doc h1')
 if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }) }
 window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
 window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
}
function reveal() {
 const id = decodeURIComponent(window.location.hash.slice(1))
 if (!id) return
 const target = document.getElementById(id)
 if (!target) return
 const summary = target.nextElementSibling
 if (summary instanceof HTMLDetailsElement && summary.classList.contains('case-summary')) summary.open = true
 let el: HTMLElement | null = target
 while (el) { if (el instanceof HTMLDetailsElement) el.open = true; el = el.parentElement }
 target.scrollIntoView()
}
onMounted(() => { preparePageLinks(); window.addEventListener('hashchange', reveal); window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll(); requestAnimationFrame(reveal) })
onUnmounted(() => {
 window.removeEventListener('hashchange', reveal)
 window.removeEventListener('scroll', updateScroll)
 navObserver?.disconnect()
 for (const link of updatedLinks) link.removeAttribute('target')
 updatedLinks.clear()
})
</script>
<template><button v-if="showTop" class="back-to-top" type="button" @click="backToTop"><span aria-hidden="true">↑</span> Back to top</button></template>

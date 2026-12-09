<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
const showTop = ref(false)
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
onMounted(() => { window.addEventListener('hashchange', reveal); window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll(); requestAnimationFrame(reveal) })
onUnmounted(() => {
 window.removeEventListener('hashchange', reveal)
 window.removeEventListener('scroll', updateScroll)
})
</script>
<template><button v-if="showTop" class="back-to-top" type="button" @click="backToTop"><span aria-hidden="true">↑</span> Back to top</button></template>

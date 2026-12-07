<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
function reveal() {
 const id = decodeURIComponent(window.location.hash.slice(1))
 if (!id) return
 const target = document.getElementById(id)
 if (!target) return
 let el: HTMLElement | null = target
 while (el) { if (el instanceof HTMLDetailsElement) el.open = true; el = el.parentElement }
 target.scrollIntoView()
}
onMounted(() => { window.addEventListener('hashchange', reveal); requestAnimationFrame(reveal) })
onUnmounted(() => window.removeEventListener('hashchange', reveal))
</script>
<template><span aria-hidden="true"></span></template>

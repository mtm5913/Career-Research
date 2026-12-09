<script setup lang="ts">
import {onMounted,onUnmounted,ref} from 'vue'
const ripples=ref<{id:number,x:number,y:number}[]>([])
let serial=0
const timers=new Set<ReturnType<typeof setTimeout>>()
function ripple(event:MouseEvent){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!document.querySelector('.dark-portfolio')||event.detail===0)return
 const target=event.target as HTMLElement
 if(!target.closest('a,button,summary'))return
 const id=serial++;ripples.value.push({id,x:event.clientX,y:event.clientY})
 const timer=setTimeout(()=>{ripples.value=ripples.value.filter(r=>r.id!==id);timers.delete(timer)},800);timers.add(timer)
}
onMounted(()=>document.addEventListener('click',ripple))
onUnmounted(()=>{document.removeEventListener('click',ripple);timers.forEach(clearTimeout)})
</script>
<template><Teleport to="body"><div class="click-ripples" aria-hidden="true"><span v-for="r in ripples" :key="r.id" :style="{left:r.x+'px',top:r.y+'px'}"/></div></Teleport></template>

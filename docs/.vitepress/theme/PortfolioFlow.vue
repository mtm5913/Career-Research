<script setup lang="ts">
import {ref,onMounted,onUnmounted} from 'vue'
import {withBase} from 'vitepress'
const height=ref(2600)
const route=ref('')
const threads=ref<string[]>([])
let observer:ResizeObserver|undefined
let frame=0
function measure(){
 const root=document.querySelector<HTMLElement>('.dark-portfolio .vp-doc>div')
 if(!root)return
 const box=root.getBoundingClientRect()
 height.value=Math.ceil(box.height)
 const headings=[...root.querySelectorAll<HTMLElement>(':scope > h2')]
 const ys=headings.map(el=>el.getBoundingClientRect().top-box.top)
 const start=Math.max(180,(ys[0]||400)-110)
 const points=[{x:985,y:start},...ys.slice(1).map((y,i)=>({x:i%2?985:15,y:y-35})),{x:870,y:height.value-30}]
 function path(offset:number){
 let d=`M ${points[0].x+offset} ${points[0].y}`
 for(let i=1;i<points.length;i++){
 const a=points[i-1],b=points[i],turn=Math.max(a.y,b.y-110)
 const sway=a.x>500?-65:65
 d+=` C ${a.x+offset+sway} ${a.y+(turn-a.y)*.3}, ${a.x+offset-sway} ${a.y+(turn-a.y)*.7}, ${a.x+offset} ${turn} C ${a.x+offset} ${b.y-10}, ${b.x+offset} ${b.y-100}, ${b.x+offset} ${b.y}`
 }
 return d
 }
 route.value=path(0)
 threads.value=Array.from({length:28},(_,i)=>path((i-13.5)*2.7))
}
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(measure)}
onMounted(()=>{const root=document.querySelector('.dark-portfolio .vp-doc>div');if(root){observer=new ResizeObserver(schedule);observer.observe(root)}window.addEventListener('resize',schedule);schedule()})
onUnmounted(()=>{observer?.disconnect();window.removeEventListener('resize',schedule);cancelAnimationFrame(frame)})
</script>
<template>
<div class="portfolio-flow" aria-hidden="true">
<svg :viewBox="`0 0 1000 ${height}`" preserveAspectRatio="none" fill="none">
 <defs>
  <linearGradient id="flow-spectrum" x1="0" x2="1000" gradientUnits="userSpaceOnUse"><stop stop-color="#e5ac79"/><stop offset=".24" stop-color="#b190d3"/><stop offset=".5" stop-color="#63cedc"/><stop offset=".75" stop-color="#88b5d5"/><stop offset="1" stop-color="#edbd88"/></linearGradient>
  <pattern id="flow-water-texture" width="1000" height="667" patternUnits="userSpaceOnUse"><image :href="withBase('/images/dark-water-hero.png')" width="1000" height="667" preserveAspectRatio="xMidYMid slice"/></pattern>
  <filter id="flow-soft" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="flow-refraction" x="-30%" y="-10%" width="160%" height="120%"><feTurbulence baseFrequency=".015 .025" numOctaves="2" seed="12" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="24"/></filter>
 </defs>
 <path :d="route" stroke="url(#flow-spectrum)" stroke-width="32" opacity=".16" filter="url(#flow-soft)"/>
 <path :d="route" stroke="url(#flow-water-texture)" stroke-width="50" opacity=".42" filter="url(#flow-refraction)"/>
 <path :d="route" stroke="url(#flow-spectrum)" stroke-width="1.5" opacity=".55" filter="url(#flow-refraction)"/>
 <path v-for="(d,i) in threads" :key="i" :d="d" stroke="url(#flow-spectrum)" :stroke-width="i%5===0?.7:.35" :opacity="i%5===0?.4:.22"/>
</svg>
</div>
</template>

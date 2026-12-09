<script setup lang="ts">
const lines = Array.from({length:36},(_,i)=>{const y=400+i*3.7;return `M -80 ${y+80} C 150 ${y-140}, 190 ${y+160}, 360 ${y-20} S 550 ${y-290}, 740 ${y-170} S 910 ${y-300}, 1080 ${y-340}`})
</script>
<template>
<svg class="water-lines" viewBox="0 0 1000 640" fill="none" aria-hidden="true">
 <defs>
  <linearGradient id="thread-color" x1="0" y1="600" x2="900" y2="100" gradientUnits="userSpaceOnUse"><stop stop-color="#a7cbd0"/><stop offset=".38" stop-color="#bdb39d"/><stop offset=".65" stop-color="#90d5df"/><stop offset="1" stop-color="#e2c4a5"/></linearGradient>
  <linearGradient id="water-color" x1="200" y1="600" x2="850" y2="90" gradientUnits="userSpaceOnUse"><stop stop-color="#45d4d0"/><stop offset=".24" stop-color="#68bada"/><stop offset=".44" stop-color="#e4b274"/><stop offset=".6" stop-color="#9984d0"/><stop offset=".8" stop-color="#73dfef"/><stop offset="1" stop-color="#df9b87"/></linearGradient>
  <filter id="water-warp" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".009 .018" numOctaves="2" seed="8" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="55" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".7"/></filter>
  <filter id="water-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 <g class="geometry" stroke="#d8c6a3" stroke-width=".8" opacity=".6"><circle cx="653" cy="275" r="205"/><circle cx="696" cy="342" r="103"/><path d="M515 548V135H902V548ZM792 12V608M340 493H965"/></g>
 <g class="water-light" stroke="url(#water-color)" filter="url(#water-warp)">
 <path class="water-haze" filter="url(#water-glow)" stroke-width="13" d="M300 570Q500 520 535 385T760 245T1000 90M380 610Q600 410 700 450T990 280"/>
 <path stroke-width="2.2" d="M300 570Q500 520 535 385T760 245T1000 90M380 610Q600 410 700 450T990 280M480 590Q470 410 640 340T920 160M500 500Q700 550 840 390T980 210"/>
 <path stroke-width="1" d="M480 280Q720 440 950 280M500 380Q680 230 930 400M400 520Q670 390 950 520M630 170Q620 350 800 520"/>
 </g>
 <g class="flow-threads" stroke="url(#thread-color)" stroke-width=".65"><path v-for="(d,i) in lines" :key="i" :d="d" :style="{'--thread-delay':`${i*14}ms`}"/></g>
</svg>
</template>

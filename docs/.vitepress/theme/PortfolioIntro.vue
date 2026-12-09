<script setup lang="ts">
import { withBase } from 'vitepress'
import WaterLines from './WaterLines.vue'
</script>
<template>
 <section class="portfolio-intro" aria-labelledby="portfolio-intro-title">
  <div class="intro-copy">
   <p class="page-label">UX RESEARCH · HCI · MAY 2028</p>
   <h1 id="portfolio-intro-title">People first.<br>Understanding follows.</h1>
   <p class="intro-lead">I’m Megan, an HCI student interested in UX research and making everyday experiences easier to understand.</p>
   <p class="intro-facts">Bachelor’s student · Expected May 2028<br>Seeking undergraduate UX research internships<br>Available full time during summer</p>
   <a class="intro-link" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
  </div>
  <div class="intro-art"><img class="water-art-image" :src="withBase('/images/dark-water-hero.png')" alt="" width="1536" height="1024" fetchpriority="high"><WaterLines /></div>
 </section>
</template>

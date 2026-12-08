<script setup lang="ts">
import { withBase } from 'vitepress'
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
  <figure class="intro-image">
   <div class="image-frame"><img :src="withBase('/images/listening-study.png')" width="1536" height="1024" alt="Illustrative still life of a blank notebook, blue pen and headphones in warm daylight." fetchpriority="high"></div>
   <figcaption>start by listening <span aria-hidden="true">↗</span></figcaption>
  </figure>
 </section>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'

const projects = [
  { id: 'spotify', name: 'Spotify', category: 'Interviews & synthesis' },
  { id: 'fieldlight', name: 'Fieldlight', category: 'RAG app' },
  { id: 'lecture-to-learning', name: 'Lecture to Learning', category: 'Educational content system' },
  { id: 'diary', name: 'Diary study', category: 'Research to design opportunities' },
  { id: 'olive', name: 'Olive', category: 'AI-assisted app development' },
]
</script>

<template>
  <section class="editorial-intro" aria-labelledby="portfolio-intro-title">
    <div class="editorial-intro-copy">
      <p class="page-label">UX Research · HCI · May 2028</p>
      <h1 id="portfolio-intro-title">People first. <em>Understanding follows.</em></h1>
      <p>I’m Megan, an HCI student interested in UX research and making everyday experiences easier.</p>
      <p class="editorial-intro-facts">Bachelor’s student · Expected May 2028<br>Seeking undergraduate UX research internships<br>Available full time during summer</p>
    </div>
    <div class="editorial-hero">
      <img class="editorial-hero-water" :src="withBase('/images/dark-water-hero.png')" alt="" width="1536" height="1024" fetchpriority="high">
      <img class="editorial-hero-wordmark" :src="withBase('/images/ux-marks-the-spot-ivory.png')" alt="UX marks the spot" width="1500" height="1080">
    </div>
  </section>

  <nav id="projects" class="editorial-projects" aria-label="Portfolio projects">
    <a v-for="project in projects" :key="project.id" :class="'cover-' + project.id" :href="'#' + project.id">
      <span class="editorial-project-image" aria-hidden="true"></span>
      <span class="editorial-project-caption">
        <span class="editorial-project-category">{{ project.category }}</span>
        <span class="editorial-project-name">{{ project.name }}</span>
        <span class="editorial-project-arrow" aria-hidden="true">→</span>
      </span>
    </a>
  </nav>
</template>

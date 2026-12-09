<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'

const studiesPath = '/case-studies.html'
const projects = [
  { id: 'spotify', name: 'Spotify', category: 'Interviews & synthesis', cover: 'spotify-illustration.png', project: withBase('/research-projects.html#spotify') },
  { id: 'fieldlight', name: 'Fieldlight', category: 'RAG app', cover: 'fieldlight-logo.png', project: 'https://fieldlight.megan373lab.xyz/' },
  { id: 'lecture-to-learning', name: 'Lecture to Learning', category: 'Educational content system', cover: 'lecture-to-learning-logo.png', project: 'https://lecture.megan373lab.xyz/' },
  { id: 'diary', name: 'Diary study', category: 'Research to design opportunities', cover: 'diary-illustration-close.png', project: withBase('/research-projects.html#diary') },
  { id: 'olive', name: 'Olive', category: 'AI-assisted app development', cover: 'olive-icon.png', project: 'https://github.com/mtm5913/my-app-studio' },
]

function redirectLegacyCaseStudy() {
  const { hash } = window.location
  if (projects.some((project) => hash === '#' + project.id)) {
    window.location.replace(withBase(studiesPath + hash))
  }
}

onMounted(() => {
  redirectLegacyCaseStudy()
  window.addEventListener('hashchange', redirectLegacyCaseStudy)
})
onUnmounted(() => window.removeEventListener('hashchange', redirectLegacyCaseStudy))
</script>

<template>
  <section class="editorial-intro" aria-labelledby="portfolio-intro-title">
    <div class="editorial-intro-copy">
      <p class="page-label">UX Research · HCI · May 2028</p>
      <h1 id="portfolio-intro-title">Curious about people.<br>Thoughtful about what comes next.</h1>
      <p>I’m Megan, an HCI student interested in UX research and making everyday experiences easier.</p>
      <p class="editorial-intro-facts">Bachelor’s student · Expected May 2028<br>Seeking undergraduate UX research internships<br>Available full time during summer</p>
    </div>
  </section>

  <section id="projects" class="editorial-projects" aria-label="Portfolio projects">
    <article v-for="project in projects" :key="project.id" :class="'cover-' + project.id">
      <img class="editorial-project-image" :class="{ 'editorial-project-logo': project.cover }" :src="withBase('/images/portfolio/' + (project.cover ?? project.id + '.jpg'))" alt="" :loading="['diary', 'olive'].includes(project.id) ? 'lazy' : 'eager'" decoding="async">
      <div class="editorial-project-caption">
        <span class="editorial-project-category">{{ project.category }}</span>
        <h2 class="editorial-project-name">{{ project.name }}</h2>
        <div class="editorial-project-links">
          <a :href="project.project" :target="project.project.startsWith('https://') ? '_blank' : undefined" rel="noopener" :aria-label="'View project: ' + project.name">View project</a>
          <a :href="withBase(studiesPath + '#' + project.id)" :aria-label="'Read case study: ' + project.name">Read case study</a>
        </div>
      </div>
    </article>
  </section>
</template>

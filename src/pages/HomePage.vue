<template>
  <HeroSection />
  <ProjectsSection />
  <AboutMeSection />
  <ExperienceSection />
  <SkillsSection />
  <EducationSection />
  <ContactSection />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import { useLanguage } from '../composables/useLanguage'
import { usePageSeo, absoluteUrl } from '../composables/usePageSeo'

const AboutMeSection = defineAsyncComponent(() => import('../components/AboutMeSection.vue'))
const ProjectsSection = defineAsyncComponent(() => import('../components/ProjectsSection.vue'))
const ExperienceSection = defineAsyncComponent(() => import('../components/ExperienceSection.vue'))
const SkillsSection = defineAsyncComponent(() => import('../components/SkillsSection.vue'))
const EducationSection = defineAsyncComponent(() => import('../components/EducationSection.vue'))
const ContactSection = defineAsyncComponent(() => import('../components/ContactSection.vue'))

const { cvData, currentLanguage } = useLanguage()

usePageSeo({
  path: '/',
  title: () => `Irvin Benitez — ${cvData.value.title}`,
  description: () => currentLanguage.value === 'es'
    ? 'Full Stack Software Engineer en Panamá. Desarrollo de extremo a extremo, arquitectura, APIs y mantenimiento de aplicaciones. Experiencia y proyectos.'
    : 'Full Stack Software Engineer in Panama. End-to-end development, software architecture, APIs and application maintenance. Experience and projects.',
  schema: () => [
    {
      '@type': 'ProfilePage',
      '@id': absoluteUrl('/#profile'),
      url: absoluteUrl('/'),
      name: 'Irvin Benitez',
      isPartOf: { '@id': absoluteUrl('/#website') },
      mainEntity: {
        '@type': 'Person',
        '@id': absoluteUrl('/#person'),
        name: cvData.value.name,
        jobTitle: cvData.value.title,
        description: cvData.value.professionalProfile,
      },
      dateModified: '2026-11-07',
    },
    {
      '@type': 'ItemList',
      name: currentLanguage.value === 'es' ? 'Proyectos de Irvin Benitez' : 'Projects by Irvin Benitez',
      itemListElement: cvData.value.projects.map((project, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: project.title,
          description: project.description,
          codeRepository: project.github,
          url: project.url ?? project.github,
          programmingLanguage: project.technologies,
          author: { '@id': absoluteUrl('/#person') },
        },
      })),
    },
  ],
})
</script>

<template>
  <section
    id="skills"
    ref="container"
    class="reveal-section section py-16 sm:py-20 lg:py-28"
    aria-labelledby="skills-heading"
  >
    <div class="container mx-auto px-4 sm:px-6 max-w-6xl">
      <SectionHeader
        :eyebrow="t.skillsEyebrow"
        :title="t.technicalSkills"
        heading-id="skills-heading"
        :description="t.skillsDescription"
      />

      <div class="border-t border-border">
        <article
          v-for="group in groups"
          :key="group.id"
          class="reveal-child skill-row"
          :aria-labelledby="`skill-${group.id}`"
        >
          <h3 :id="`skill-${group.id}`" class="text-h3 text-fg">{{ t.skillGroupTitles[group.id] }}</h3>
          <div class="min-w-0">
            <div v-if="group.technologies.length" class="mb-4">
              <p class="text-label-md text-muted mb-2">{{ t.skillTechnologies }}</p>
              <ul class="flex flex-wrap gap-2">
                <li v-for="technology in group.technologies" :key="technology" class="skill-chip">{{ technology }}</li>
              </ul>
            </div>
            <p class="text-label-md text-muted mb-2">{{ t.skillCompetencies }}</p>
            <ul class="space-y-1.5 text-body-md text-fg-soft list-disc pl-4">
              <li v-for="competency in group.competencies" :key="competency">{{ competency }}</li>
            </ul>
          </div>
        </article>
      </div>

      <div class="reveal-child skill-row">
        <h3 class="text-h3 text-fg">{{ t.languages }}</h3>
        <p class="text-body-md text-fg-soft">{{ cvData.technicalSkills.languages.join(' · ') }}</p>
      </div>

      <details v-if="complementarySkills.length" class="reveal-child mt-4">
        <summary class="supporting-summary text-label-lg text-fg-soft">{{ t.supportingSkills }}</summary>
        <ul class="flex flex-wrap gap-2 mt-3">
          <li v-for="skill in complementarySkills" :key="skill" class="skill-chip">{{ skill }}</li>
        </ul>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { useScrollReveal } from '../composables/useScrollReveal'
import SectionHeader from './SectionHeader.vue'

const { t, cvData } = useLanguage()
const container = ref<HTMLElement>()

const { observe } = useScrollReveal()

onMounted(() => {
  if (container.value) observe(container.value)
})

const groups = computed(() => cvData.value.skillGroups ?? [])
const complementarySkills = computed(() => {
  const skills = cvData.value.technicalSkills
  const primary = new Set(groups.value.flatMap(group => group.technologies))
  const represented = new Set(['CI/CD', 'Principios MVC', 'MVC Principles', 'UML'])
  const declared = [
    ...skills.frontend, ...skills.databases, ...skills.tools,
    ...skills.dataAnalysis, ...skills.design, ...skills.methodologies,
  ]
  return [...new Set(declared)].filter(skill => !primary.has(skill) && !represented.has(skill))
})
</script>

<style scoped>
.skill-row {
  display: grid;
  gap: 16px;
  padding-block: 24px;
  border-bottom: 1px solid var(--border);
}

@media (min-width: 768px) {
  .skill-row {
    grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr);
    gap: 32px;
  }
}

.skill-chip {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: var(--fg);
  background: var(--surface-high);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  padding: 4px 12px;
}

.supporting-summary {
  width: fit-content;
  min-height: 44px;
  padding-block: 12px;
  cursor: pointer;
}

.supporting-summary:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
</style>

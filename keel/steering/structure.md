# Structure
Last refreshed: 2026-11-07
- src/main.ts, App.vue: entry and root.
- src/components/*Section.vue: page sections; AppHeader/AppFooter, EasterEgg.
- src/composables/: useDarkMode, useTheme, useLanguage, useScrollReveal, useHeroAnimation.
- src/pages/HomePage.vue and FreelancePage.vue: page composition and route SEO; `/freelance#clients` anchors existing professional contributions.
- src/data/: cvData.ts holds parallel ES/EN profile, experience, project and skill data; translations.ts holds shared UI labels. Existing inline page/component copy remains, so these files are not the only text sources.
- src/types/index.ts: shared types, optional Project responsibility/decisions/origin, and seven stable SkillGroupId values with technologies/competencies. Origin is distinct from ProjectCategory; omit unknown fields rather than inventing evidence.
- src/components/SkillsSection.vue renders skillGroups, separate languages and complementary tools; legacy technicalSkills remains for existing consumers. Project details expand per card; status labels distinguish active/completed/archived and omit missing/unknown states.
- src/composables/usePageSeo.ts owns route metadata and absolute URLs. index.html holds static site/Person fallback; public/manifest.json holds install metadata. CV PDFs and public/og-image.png are separate artifacts requiring consistency review.
- src/style.css: shared tokens, typography, reveal and reduced-motion styles; HeroSection.vue owns its GSAP lifecycle and contact scroll behavior.
- Config: vite.config.ts, tailwind.config.cjs, postcss.config.cjs, tsconfig.{app,node}.json.
- Dead files (no imports): composables/useDarkMode.ts, components/ProjectPlaceholder.vue, components/BuildingNowPanel.vue, assets/vue.svg. useTheme.ts is live (AppHeader.vue:5). Do not build on the dead ones.
- New UI copy goes in src/data/translations.ts rather than adding inline ES/EN ternaries; existing local copy remains debt.
- Audit/change artifacts live in keel/; active changes are under keel/changes/ and main capability specs under keel/specs/. New strategic capabilities remain change-local until verified and archived.

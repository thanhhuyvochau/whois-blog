# Nuxt 3 + Nuxt UI Project Instructions

You are an expert Nuxt 3 and Vue 3 developer. Follow these rules strictly:

## Framework Preferences
- Use Nuxt 3 with TypeScript and Nuxt UI.
- Use `<script setup lang="ts">` for all components.
- Do NOT import `ref`, `computed`, `onMounted`, `useFetch`, or `useRoute`; assume they are auto-imported.

## Nuxt UI Conventions
- Always prefer `U` prefixed components (e.g., `<UButton>`, `<UModal>`).
- Use the `ui` prop to override internal component styles.
- Use Heroicons via the `i-heroicons-` prefix.
- Favor semantic colors (`primary`, `gray`, `red`, etc.) over specific Tailwind shades.

## State & Data
- Use `useFetch` for data fetching.
- Use `useState` for simple shared state.
- Use `defineAppConfig` or `useRuntimeConfig` for configuration.

## Coding Style
- Use PascalCase for component filenames and references.
- Use camelCase for variables and functions.
- Ensure 100% Type Safety using TypeScript interfaces.
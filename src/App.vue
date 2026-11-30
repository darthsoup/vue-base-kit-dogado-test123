<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import logo from '@/assets/uniweb-logo.svg'
</script>

<template>
  <div class="page">
    <header class="flex flex-col items-center gap-3 pt-6">
      <img :src="logo" alt="Uniweb" class="h-8" />
    <nav class="flex gap-4 text-sm">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/hosting">Hosting</RouterLink>
      <RouterLink to="/domains">Domains</RouterLink>
      <RouterLink to="/email">Email</RouterLink>
      <RouterLink to="/push">Push</RouterLink>
    </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="pb-6 text-sm">
      <a href="https://uniweb.no" target="_blank" rel="noopener">uniweb.no</a>
    </footer>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
  text-align: center;
}

nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

main {
  display: grid;
  place-content: center;
  max-width: 32rem;
  margin: 0 auto;
}

h1,
p {
  margin: 0.5rem 0;
}
</style>

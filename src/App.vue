<script setup lang="ts">
import { useTeam } from "./store";

const team = useTeam();
</script>

<template>
  <header>
    <RouterLink to="/">Pokédex</RouterLink>
    |
    <RouterLink to="/equipe">Mon équipe ({{ team.items.length }}/6)</RouterLink>
  </header>
  <RouterView />
</template>
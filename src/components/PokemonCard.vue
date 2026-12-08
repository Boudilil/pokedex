<script setup lang="ts">
import type { Pokemon } from "../types";

defineProps<{ pokemon: Pokemon }>();
</script>

<template>
  <RouterLink :to="`/pokemon/${pokemon.name}`">
    <article>
      <img
        :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`"
        :alt="pokemon.name"
      />
      <span>#{{ String(pokemon.id).padStart(3, "0") }}</span>
      <h2>{{ pokemon.name }}</h2>
    </article>
  </RouterLink>
</template>

<style scoped>
a {
  display: block;
  color: inherit;
  text-decoration: none;
}

article {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #ffc5d3;
}

h2 {
  margin: 0;
  font-size: 1rem;
  text-transform: capitalize;
}
</style>

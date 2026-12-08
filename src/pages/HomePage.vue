<script setup lang="ts">
import { onMounted, ref } from "vue";
import PokemonCard from "../components/PokemonCard.vue";
import type { Pokemon } from "../types";

const pokemons = ref<Pokemon[]>([]);
const loading = ref(true);
const error = ref<unknown>(null);

onMounted(async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/pokemon?limit=151`,
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data: { results: { name: string }[] } = await response.json();
    pokemons.value = data.results.map(({ name }, index) => ({
      id: index + 1,
      name,
    }));
  } catch (err) {
    error.value = err;
  }
  loading.value = false;
});
</script>

<template>
  <main>
    <h1>Pokédex</h1>
    <p v-if="loading">Chargement…</p>
    <p v-else-if="error">Erreur de chargement</p>
    <ul v-else>
      <li v-for="pokemon in pokemons" :key="pokemon.id">
        <PokemonCard :pokemon="pokemon" />
      </li>
    </ul>
  </main>
</template>

<style scoped>
main {
  max-width: 60rem;
  margin: 0 auto;
  padding: 1rem;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}
</style>

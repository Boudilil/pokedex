<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import type { PokemonDetails } from "../types";
import { useTeam } from "../store";
const team = useTeam();
const route = useRoute();
const pokemon = ref<PokemonDetails | null>(null);
const loading = ref(true);
const notFound = ref(false);
const error = ref<unknown>(null);

onMounted(async () => {
  try {
    const name = encodeURIComponent(String(route.params.name));
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/pokemon/${name}`,
    );
    if (response.status === 404) {
      notFound.value = true;
    } else {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      pokemon.value = await response.json();
    }
  } catch (err) {
    error.value = err;
  }
  loading.value = false;
});
</script>

<template>
  <main>
    <p v-if="loading">Chargement…</p>
    <p v-else-if="notFound">Ce Pokémon n'existe pas.</p>
    <p v-else-if="error || !pokemon">Erreur de chargement</p>
    <article v-else>
      <img
        :src="pokemon.sprites.other['official-artwork'].front_default"
        :alt="pokemon.name"
      />
      <p>Numéro : #{{ String(pokemon.id).padStart(3, "0") }}</p>
      <p>Nom : {{ pokemon.name }}</p>
      <p>Type : {{ pokemon.types.map(({ type }) => type.name).join(", ") }}</p>
      <p>Taille : {{ pokemon.height / 10 }} m</p>
      <p>Poids : {{ pokemon.weight / 10 }} kg</p>
      <p>Stats :</p>
      <p v-for="{ stat, base_stat } in pokemon.stats" :key="stat.name">
        {{ stat.name }} : {{ base_stat }}
      </p>
      <button v-if="team.has(pokemon.id)" @click="team.remove(pokemon.id)">
  Retirer de l'équipe
</button>
<button v-else-if="team.items.length >= 6" disabled>Équipe complète</button>
<button v-else @click="team.add(pokemon)">Ajouter à l'équipe</button>
    </article>
    <RouterLink to="/">Retour à la liste</RouterLink>
  </main>
</template>

<style scoped>
main {
  max-width: 30rem;
  margin: 0 auto;
  padding: 1rem;
  text-align: center;
}

img {
  width: 100%;
}

h1 {
  text-transform: capitalize;
}

ul {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 0;
  list-style: none;
}

dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem 1rem;
  text-align: left;
}

dd {
  margin: 0;
}
</style>

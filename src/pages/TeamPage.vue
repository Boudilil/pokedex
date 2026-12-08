<script setup lang="ts">
import PokemonCard from "../components/PokemonCard.vue";
import { useTeam } from "../store";

const team = useTeam();
</script>

<template>
  <main>
    <h1>Mon équipe</h1>
    <ul>
      <li v-for="pokemon in team.items" :key="pokemon.id">
        <PokemonCard :pokemon="pokemon" />
        <button @click="team.remove(pokemon.id)">Retirer</button>
      </li>
    </ul>
  </main>
</template>
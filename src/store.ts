import { defineStore } from "pinia";
import { ref } from "vue";
import type { Pokemon } from "./types";

export const useTeam = defineStore("team", () => {
  const items = ref<Pokemon[]>([]);
  const has = (id: number) => items.value.some((p) => p.id === id);
  const add = (pokemon: Pokemon) => {
    if (items.value.length < 6 && !has(pokemon.id)) items.value.push(pokemon);
  };
  const remove = (id: number) => {
    items.value = items.value.filter((p) => p.id !== id);
  };
  return { items, has, add, remove };
});
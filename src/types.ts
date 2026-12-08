export interface Pokemon {
  id: number;
  name: string;
}

export interface PokemonDetails extends Pokemon {
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: { other: { "official-artwork": { front_default: string } } };
}

import React from "react";
import Card from "./Card";
import { useQuery } from "@tanstack/react-query";
import { getPokemonsDetails } from "../api/pokemon_api";

function PokemonCard({ data }) {
  const { data: pokemonData } = useQuery(getPokemonsDetails(data.name));

  return (
    <Card pokemonName={pokemonData?.name || data?.name} data={pokemonData} />
  );
}

export default PokemonCard;

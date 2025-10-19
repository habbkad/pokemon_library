import React from "react";
import Card from "./Card";
import { useQuery } from "@tanstack/react-query";
import { getPokemonsDetails } from "../api/pokemon_api";
import useStore from "../store/zustandStore";

function PokemonCard({ data }) {
  const { data: pokemonData, isLoading } = useQuery(
    getPokemonsDetails(data.name)
  );

  return (
    <div>
      <Card pokemonName={data?.name} data={pokemonData} />
    </div>
  );
}

export default PokemonCard;

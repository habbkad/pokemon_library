import React from "react";
import PokemonCard from "../components/PokemonCard";
import { useQuery } from "@tanstack/react-query";
import { getPokemons, getPokemonsSecondApi } from "../api/pokemon_api";

function Home() {
  const { data: pokemonData, isLoading, isError } = useQuery(getPokemons());
  const {
    data: pokemonData2,
    isLoading: loading2,
    isError: error2,
  } = useQuery(getPokemonsSecondApi());

  if (isError) {
    return <>Loaing Error!!!</>;
  }

  return (
    <>
      {" "}
      <div className="mt-4 mx-10">
        <p className="text-4xl md:text-8xl  ">Pokemon Library</p>
      </div>
      <div className="mx-10 grid md:grid-cols-5 md:gap-4 md:p-4 sm:flex-col sm:justify-center	">
        {isError ? (
          <>Loading Erro...</>
        ) : isLoading ? (
          <>Loading...</>
        ) : (
          pokemonData.results.map((item: { name: string; url: string }) => {
            return (
              <div className="">
                <PokemonCard data={item} />
              </div>
            );
          })
        )}
      </div>
      <br />
      <p className="text-4xl ml-9 mt-12">Second Api</p>
      <div className="mx-10 grid md:grid-cols-5 md:gap-4 md:p-4 sm:flex-col sm:justify-center	">
        {error2 ? (
          <>Loading error ...</>
        ) : loading2 ? (
          <>Loading...</>
        ) : (
          pokemonData2.results.map((item: { name: string; url: string }) => {
            return (
              <div className="">
                <PokemonCard data={item} />
              </div>
            );
          })
        )}
      </div>
    </>
  );
}

export default Home;

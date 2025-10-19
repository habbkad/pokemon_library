import { useNavigate, useParams } from "react-router-dom";
import { getPokemonsDetails } from "../api/pokemon_api";
import { useQuery } from "@tanstack/react-query";
function PokemonDetails() {
  const navigate = useNavigate();
  const { name } = useParams();
  //   const pokemonStoreData = useStore((state) => state.pokemonStoreData);

  const { data: pokemonStoreData, isLoading } = useQuery(
    getPokemonsDetails(name)
  );
  if (isLoading) {
    return <>Loading...</>;
  }
  return (
    <div className="md:mx-36">
      <div className="flex"></div>{" "}
      <div className="md:flex px-6">
        {" "}
        <div className="mt-6">
          <button
            onClick={() => navigate("/")}
            className="  secondary bg-slate-50 text-foreground text-black  rounded-2xl h-[30px] hover:bg-muted gap-2 md:w-[100px] sm:w-[100px] px-3"
          >
            <p className="text-black hover:text-white"> {`<- Back`} </p>
          </button>
        </div>
        <div className="md:w-1/3">
          <img
            src={pokemonStoreData?.sprites?.other?.home?.front_default}
            className="w-[120%]"
          />
        </div>
        <div className="md:w-2/3">
          <div className="md:mt-[20%]">
            <p className="text-5xl md:text-6xl font-bold text-foreground capitalize">
              {pokemonStoreData?.name}
            </p>
            <br />
            <p></p>
          </div>
        </div>
      </div>{" "}
      <div>
        <div className="mx-10 grid md:grid-cols-4 md:gap-4 md:p-4">
          {" "}
          <div className="mt-5 p-6 rounded-lg border-4 border bg-card text-card-foreground shadow-sm">
            <h3 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">
              Height
            </h3>
            <p className="text-foreground text-2xl font-bold">
              {(pokemonStoreData.height / 10).toFixed(1)} m
            </p>
          </div>
          <div className="mt-5 p-6 rounded-lg border-4 border bg-card text-card-foreground shadow-sm">
            <h3 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">
              Weight
            </h3>
            <p className="text-foreground text-2xl font-bold">
              {(pokemonStoreData.weight / 10).toFixed(1)} Kg
            </p>
          </div>
          {pokemonStoreData?.abilities && (
            <div className="mt-5 p-6 rounded-lg border-4 border bg-card text-card-foreground shadow-sm">
              <h3 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">
                Abilities
              </h3>
              <p className="text-foreground text-2xl font-bold">
                {pokemonStoreData?.abilities?.map((item) => {
                  return <> {item.ability.name}.</>;
                })}
              </p>
            </div>
          )}
        </div>
        <div className="bg-card p-8 border-border">
          <h2 className="text-foreground text-2xl font-bold mb-6">
            Base Stats
          </h2>
          <div className="space-y-4">
            {pokemonStoreData?.stats?.map((stat) => (
              <div key={stat.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground capitalize">
                    {stat?.stat?.name}
                  </span>
                  <span className="text-foreground font-bold">
                    {stat.base_stat}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-500"
                    style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetails;

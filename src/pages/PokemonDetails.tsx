import { useNavigate, useParams } from "react-router-dom";
import { getPokemonsDetails } from "../api/pokemon_api";
import { useQuery } from "@tanstack/react-query";
function PokemonDetails() {
  const navigate = useNavigate();
  const { name } = useParams();
  //   const pokemonStoreData = useStore((state) => state.pokemonStoreData);

  const {
    data: pokemonStoreData,
    isLoading,
    isError,
  } = useQuery(getPokemonsDetails(name || ""));
  if (isLoading) {
    return <div className="detail-status">Loading Pokémon stats...</div>;
  }
  if (isError || !pokemonStoreData) {
    return (
      <div className="detail-status">
        <strong>Stats unavailable</strong>
        <span>Unable to load this Pokémon&apos;s details.</span>
        <button onClick={() => navigate("/")} className="detail-back-button">
          Back to library
        </button>
      </div>
    );
  }
  const statTotal = pokemonStoreData.stats?.reduce(
    (total: number, stat: { base_stat: number }) => total + stat.base_stat,
    0,
  );
  return (
    <main className="detail-page">
      <nav className="detail-nav">
        <button onClick={() => navigate("/")} className="detail-back-button">
          <span aria-hidden="true">←</span> Back to library
        </button>
        <span>Pokédex profile</span>
      </nav>

      <section className="detail-hero">
        <div className="detail-art-panel">
          <p className="detail-number">
            #{String(pokemonStoreData.id).padStart(3, "0")}
          </p>
          <img
            src={pokemonStoreData.sprites?.other?.home?.front_default}
            alt={pokemonStoreData.name || "Pokémon"}
            className="detail-image"
          />
        </div>
        <div className="detail-intro">
          <p className="eyebrow">Pokémon profile</p>
          <h1>{pokemonStoreData.name}</h1>
          <div className="type-list">
            {pokemonStoreData.types?.map((item: { type: { name: string } }) => (
              <span key={item.type.name}>{item.type.name}</span>
            ))}
          </div>
          <p className="detail-summary">
            A closer look at the abilities, measurements, and battle profile of
            this Pokémon.
          </p>
          <div className="detail-facts">
            <div>
              <span>Height</span>
              <strong>{(pokemonStoreData.height / 10).toFixed(1)} m</strong>
            </div>
            <div>
              <span>Weight</span>
              <strong>{(pokemonStoreData.weight / 10).toFixed(1)} kg</strong>
            </div>
            <div>
              <span>Base total</span>
              <strong>{statTotal}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-content">
        <div className="stats-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Battle profile</p>
              <h2>Base stats</h2>
            </div>
            <strong>
              {statTotal} <small>total</small>
            </strong>
          </div>
          <div className="stats-list">
            {pokemonStoreData.stats?.map(
              (stat: { stat: { name: string }; base_stat: number }) => (
                <div className="stat-row" key={stat.stat.name}>
                  <div className="stat-label">
                    <span>{stat.stat.name.replace("-", " ")}</span>
                    <strong>{stat.base_stat}</strong>
                  </div>
                  <div className="stat-track">
                    <div
                      className="stat-fill"
                      style={{
                        width: `${Math.min((stat.base_stat / 255) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
        <aside className="abilities-panel">
          <p className="eyebrow">Signature traits</p>
          <h2>Abilities</h2>
          <div className="ability-list">
            {pokemonStoreData.abilities?.map(
              (item: { ability: { name: string } }) => (
                <span key={item.ability.name}>
                  {item.ability.name.replace("-", " ")}
                </span>
              ),
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default PokemonDetails;

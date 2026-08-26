// ...existing code...
import React from "react";
import { Link } from "react-router-dom";

type CardProps = {
  pokemonName?: string;
  data?: [] | any;
  // optional inline width (pixels)
};

function Card({ pokemonName, data }: CardProps) {
  const statTotal = data?.stats?.reduce(
    (total: number, stat: { base_stat: number }) => total + stat.base_stat,
    0,
  );

  return (
    <div className="pokemon-card" aria-label={pokemonName}>
      <div className="relative group">
        <img
          src={data?.sprites?.other?.home?.front_default}
          alt={pokemonName}
          className="pokemon-image"
        />

        <div className="pokemon-overlay">
          <div className="pokemon-card-content">
            <p className="pokemon-number">
              #{String(data?.id || "").padStart(3, "0")}
            </p>
            <h3 className="pokemon-name">{pokemonName}</h3>
            <div className="pokemon-meta">
              <span>{data?.types?.[0]?.type?.name || "Unknown type"}</span>
              {statTotal ? <span>Base {statTotal}</span> : null}
            </div>
            <Link to={`/pokemon/${pokemonName}`} className="card-action">
              View Stats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
// ...existing code...

// ...existing code...
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/zustandStore";

type CardProps = {
  pokemonName?: string;
  data?: [] | any;
  // optional inline width (pixels)
};

function Card({ pokemonName, data }: CardProps) {
  const storePokemon = useStore((state) => state.storePokemon);

  const navigate = useNavigate();

  return (
    <div
      className="font-sans cursor-pointer w-[fit-content] mt-5"
      aria-label={pokemonName}
    >
      <div className="relative group">
        <img
          src={data?.sprites?.other?.home?.front_default}
          alt={pokemonName}
          className="w-80 h-[350px] object-cover rounded-xl transform transition-transform duration-200 group-hover:scale-105 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
        />

        <div className="absolute inset-0 rounded-xl flex flex-col justify-end p-3 transition-colors duration-200 pointer-events-none">
          {/* gradient overlay */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 group-hover:via-black/40" />

          <div className="relative z-10 w-full">
            <h3 className="text-white font-semibold text-lg mb-2 drop-shadow-md  capitalize">
              {pokemonName}
            </h3>
            <div></div>

            <button
              onClick={(e) => {
                navigate(`/pokemon/${pokemonName}`);
                storePokemon(data);
              }}
              name="View Stats"
              className="pointer-events-auto w-full bg-white/10 border border-white/20 text-white py-2 rounded-full text-sm backdrop-blur-sm transition-transform duration-150 transform translate-y-1 group-hover:translate-y-0"
            >
              View Stats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
// ...existing code...

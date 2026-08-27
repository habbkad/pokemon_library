import React, { useMemo, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import Card from "../components/Card";
import { useQuery } from "@tanstack/react-query";
import {
  getPokemons,
  getPokemonsSecondApi,
  getPokemonsDetails,
} from "../api/pokemon_api";

function Home() {
  const pageSize = 20;
  const [search, setSearch] = useState("");
  const [letter, setLetter] = useState("All");
  const [sort, setSort] = useState("az");
  const [page, setPage] = useState(1);
  const offset = (page - 1) * pageSize;
  const {
    data: pokemonData,
    isLoading,
    isError,
  } = useQuery(getPokemons(pageSize, offset));
  const {
    data: pokemonData2,
    isLoading: loading2,
    isError: error2,
  } = useQuery(getPokemonsSecondApi(pageSize, offset + pageSize));
  const numericSearch = /^\d+$/.test(search.trim());
  const {
    data: searchedPokemon,
    isLoading: loadingSearchedPokemon,
    isError: searchedPokemonError,
  } = useQuery({
    ...getPokemonsDetails(search.trim()),
    enabled: numericSearch,
  });

  const pokemon = useMemo(() => {
    const results = [
      ...(pokemonData?.results || []),
      ...(pokemonData2?.results || []),
    ];
    const unique = results.filter(
      (item, index, collection) =>
        collection.findIndex((candidate) => candidate.name === item.name) ===
        index,
    );

    return unique
      .filter((item) => item.name.includes(search.toLowerCase()))
      .filter((item) => {
        if (letter === "All") return true;
        const firstLetter = item.name[0].toUpperCase();
        return letter.includes(firstLetter);
      })
      .sort((first, second) =>
        sort === "az"
          ? first.name.localeCompare(second.name)
          : second.name.localeCompare(first.name),
      );
  }, [letter, pokemonData, pokemonData2, search, sort]);

  const isLoadingResults = isLoading || loading2 || loadingSearchedPokemon;
  const hasError =
    (isError && error2) || (numericSearch && searchedPokemonError);
  const totalPages = Math.ceil((pokemonData?.count || 0) / (pageSize * 2));

  return (
    <main className="library-shell">
      <header className="library-nav">
        <a className="brand" href="/" aria-label="Pokémon Library home">
          <span className="brand-mark">P</span>
          <span>Pokémon Library</span>
        </a>
        <span className="nav-caption">Gotta browse them all</span>
      </header>

      <section className="library-hero">
        <div>
          <p className="eyebrow">The complete Pokédex, at a glance</p>
          <h1>
            Find your next
            <br />
            <em>favourite.</em>
          </h1>
          <p className="hero-copy">
            Explore every species, compare their stats, and build your own
            collection of standouts.
          </p>
        </div>
        <div className="hero-pokeball" aria-hidden="true">
          <span />
        </div>
      </section>

      <section className="browse-section" aria-labelledby="browse-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pokédex index</p>
            <h2 id="browse-heading">
              All Pokémon <span>{pokemon.length}</span>
            </h2>
          </div>
          <label className="sort-control">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
          </label>
        </div>

        <div className="browse-controls">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name or Pokédex number..."
              aria-label="Search Pokémon by name or Pokédex number"
            />
          </label>
          <div className="letter-filter" aria-label="Filter by first letter">
            {["All", "A–F", "G–M", "N–S", "T–Z"].map((option) => {
              const value = option;
              return (
                <button
                  key={option}
                  className={letter === value ? "active" : ""}
                  onClick={() => {
                    setLetter(value);
                    setPage(1);
                  }}
                  type="button"
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {hasError ? (
          <div className="status-panel">
            <strong>We couldn’t load the Pokédex.</strong>
            <span>Check your connection and refresh to try again.</span>
          </div>
        ) : isLoadingResults ? (
          <div className="pokemon-grid" aria-label="Loading Pokémon">
            {Array.from({ length: 10 }).map((_, index) => (
              <div className="skeleton-card" key={index} />
            ))}
          </div>
        ) : numericSearch && searchedPokemon ? (
          <div className="numeric-result">
            <p className="eyebrow">Direct lookup</p>
            <div className="numeric-result-card">
              <Card pokemonName={searchedPokemon.name} data={searchedPokemon} />
            </div>
          </div>
        ) : pokemon.length ? (
          <div className="pokemon-grid">
            {pokemon.map((item: { name: string; url: string }) => (
              <PokemonCard key={item.name} data={item} />
            ))}
          </div>
        ) : (
          <div className="status-panel">
            <strong>No Pokémon found.</strong>
            <span>Try a different name or letter.</span>
          </div>
        )}
        {!numericSearch && !isLoadingResults && !hasError && totalPages > 1 && (
          <nav className="pagination" aria-label="Pokémon pages">
            <button
              type="button"
              onClick={() =>
                setPage((currentPage) => Math.max(1, currentPage - 1))
              }
              disabled={page === 1}
            >
              ← Previous
            </button>
            <span>
              Page <strong>{page}</strong> of {totalPages}
            </span>
            <button
              type="button"
              onClick={() =>
                setPage((currentPage) => Math.min(totalPages, currentPage + 1))
              }
              disabled={page >= totalPages}
            >
              Next →
            </button>
          </nav>
        )}
      </section>
    </main>
  );
}

export default Home;

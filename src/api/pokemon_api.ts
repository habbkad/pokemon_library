import { apiRequest } from "./api";
import { queryOptions } from "@tanstack/react-query";

//get pokemon data first api
export function getPokemons(limit = 20, offset = 0) {
  return queryOptions({
    queryKey: ["pokemon", limit, offset],
    queryFn: () =>
      apiRequest<any>("/", {
        method: "get",
        params: { limit, offset },
      }),
  });
}
//get pokemon data first api
export function getPokemonsSecondApi(limit = 20, offset = 0) {
  return queryOptions({
    queryKey: ["pokemon_two", limit, offset],
    queryFn: () =>
      apiRequest<any>("/", {
        method: "get",
        params: { limit, offset },
      }),
  });
}
//get wallet transaction by status
export function getPokemonsDetails(name: string) {
  return queryOptions({
    queryKey: ["pokemon_details", name],
    queryFn: () =>
      apiRequest<any>(`/${name}`, {
        method: "get",
      }),
  });
}

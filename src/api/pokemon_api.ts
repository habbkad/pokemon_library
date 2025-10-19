import { apiRequest } from "./api";
import { queryOptions } from "@tanstack/react-query";

//get pokemon data first api
export function getPokemons() {
  return queryOptions({
    queryKey: ["pokemon"],
    queryFn: () =>
      apiRequest<any>("/", {
        method: "get",
      }),
  });
}
//get pokemon data first api
export function getPokemonsSecondApi() {
  return queryOptions({
    queryKey: ["pokemon_two"],
    queryFn: () =>
      apiRequest<any>("/", {
        method: "get",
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

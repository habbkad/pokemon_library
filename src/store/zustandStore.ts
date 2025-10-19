import { create } from "zustand";

type Store = {
  pokemonStoreData: [] | any;
};
type Action = {
  storePokemon: (pokemonStoreData: Store["pokemonStoreData"]) => void;
};
const useStore = create<Store & Action>((set) => ({
  pokemonStoreData: [],
  storePokemon: (pokemonStoreData) =>
    set(() => ({
      pokemonStoreData: pokemonStoreData,
    })),
}));

export default useStore;

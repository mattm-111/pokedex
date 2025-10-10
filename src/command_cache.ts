import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js"

export async function commandShowCached(state: State){
    console.log("Currently Cached Objects: ");
    state.pokeObj.showCache();
}
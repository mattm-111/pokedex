import { initState } from "./state.js";
import {  startREPL } from "./repl.js";
import { PokeAPI, ShallowLocations } from "./pokeapi.js";



async function main() {
  const stateObj =  initState();
  await startREPL(stateObj);

  }
main();
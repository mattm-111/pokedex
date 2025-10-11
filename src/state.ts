import { createInterface, type Interface } from "readline";
import readline from 'node:readline';
import { getCommands } from "./command_reg.js";
import { PokeAPI } from "./pokeapi.js";
import { PokeStore } from "./pokestore.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>
};


export type State = {
    readLine: Interface;
    avlCmds: Record<string, CLICommand>;
    pokeObj: PokeAPI;
    pokeDex: PokeStore;
    nextLocationsURL: string;
    prevLocationsURL: string;
    lastLocExplored: string;
};


export function initState(cacheInterval: number): State{
    const readInput  = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Legally Distinct Pokedex :> ",
    })
    const cmdReg = getCommands();
    const stateObj = {
        readLine: readInput, 
        avlCmds: cmdReg,
        pokeObj: new PokeAPI(cacheInterval),
        pokeDex: new PokeStore(),
        nextLocationsURL: "",
        prevLocationsURL: "",
        lastLocExplored: "",

    };
    return stateObj;
}

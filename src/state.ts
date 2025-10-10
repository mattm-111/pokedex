import { createInterface, type Interface } from "readline";
import readline from 'node:readline';
import { getCommands } from "./command_reg.js";
import { PokeAPI } from "./pokeapi.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>
};


export type State = {
    readLine: Interface;
    avlCmds: Record<string, CLICommand>;
    pokeObj: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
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
        nextLocationsURL: "",
        prevLocationsURL: "",

    };
    return stateObj;
}

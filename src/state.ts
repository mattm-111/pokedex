import { createInterface, type Interface } from "readline";
import readline from 'node:readline';
import { getCommands } from "./command_reg.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};


export type State = {
    readLine: Interface;
    avlCmds: Record<string, CLICommand>;
};


export function initState(): State{
    const readInput  = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Legally Distinct Pokedex :> ",
    })
    const cmdReg = getCommands();
    const stateObj = {
        readLine: readInput, 
        avlCmds: cmdReg
    };
    return stateObj;
}

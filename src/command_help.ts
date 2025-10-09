import { State } from "./state.js";


export async function commandHelp(state: State){
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n\n");
    for (const command of Object.values(state.avlCmds)){
        console.log(`${command.name}: ${command.description}`);
    }

}


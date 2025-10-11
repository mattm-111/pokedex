

import { Pokemon } from "./pokestore.js";
import { State } from "./state.js";



export async function commandCatch(state: State, ...args: string[]){

    if (args.length < 1){
        throw new Error("Please specify the name of the not-pokemon you want to catch!")
    }
    const pokeName = args[0]
    console.log(`Throwing a Pokeball at ${pokeName}...`)
    try {
        const data: Pokemon = await state.pokeObj.fetchPokemon(pokeName)
        const powerLevel: number = data.base_experience * ( 1 / (90 + (Math.floor(Math.random() * 20))))
        state.pokeDex.addPoke(pokeName,data, state.lastLocExplored, powerLevel) 
        console.log(`Gotcha! ${pokeName} was caught!`);    
    }
    catch (err: any){
        throw new Error(
        `Error fetching poke info - ${err.message}`
    );
    };


}
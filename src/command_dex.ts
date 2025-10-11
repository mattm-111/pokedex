import { State } from "./state.js";

export async function commandcheckDex(state: State, ...args: string[]){
    const pokeName = args[0]
    console.log(`Checking info on ${pokeName}...`)
    const data = state.pokeDex.recPoke(pokeName);
    if (data !== undefined){
        console.log(`Name = ${data.pokeData.name}`)
        console.log(`ID = ${data.pokeData.id}`)
        console.log(`Power Level = ${data.powerLevel}`)
        console.log(`Location Caught = ${data.locCaught}`)
        console.log(`HP = ${data.pokeData.stats[0].base_stat}`)
    }
    else {throw new Error("err")};
}



export async function commandcheckMon(state: State, ...args: string[]){
    const pokeName = args[0];
    console.log(`Listing Pokemon currently in your PC`);
    state.pokeDex.listPoke();  
}
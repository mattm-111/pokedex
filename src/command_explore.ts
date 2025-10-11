import { Location } from "./pokeapi.js";
import { State } from "./state.js";



export async function commandExplore(state: State, ...args: string[]){

    if (args.length < 1){
        throw new Error("Please enter the area that you wish to explore!")
    }
    const locationName = args[0]
    console.log(`Exploring Location ${locationName}`)
    try {
        
        const data: Location = await state.pokeObj.fetchLocation(locationName); 
        console.log("While exploring you found these not-pokemon!")   
        for (const [obj, value] of data.pokemon_encounters.entries()){
            console.log(value.pokemon.name);
        }
        state.lastLocExplored = locationName;
  
    }
    catch (err){
        throw new Error(
        `Cannot find location ${locationName} to explore! Check your map!`
    );
    };

}
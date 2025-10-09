import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";



export async function commandMap(state: State){
    console.log("Getting Locations...")
    try {
        
        const data: ShallowLocations = await state.pokeObj.fetchLocations(state.nextLocationsURL);    
        for (const obj of data.results){
            console.log(obj.name);
        }
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;
    }
    catch (err){
        console.log(`Error getting locations...${err}`);
    };

}

export async function commandMapb(state: State){
    console.log("getting previous map locations");
    try {
        if (!state.prevLocationsURL) {
            throw new Error("No previous locations! Enter 'map' to begin exploring.")
        }
        const data: ShallowLocations = await state.pokeObj.fetchLocations(state.prevLocationsURL)
        for (const obj of data.results){
            console.log(obj.name);
        }
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;
        
    }
    catch (err) {
        console.log(`failure to get previous map locations... ${err}`);
    };
};
import { State } from "./state.js"
import { Pokemon } from "./pokestore.js";
import { Location, ShallowLocations } from "./pokeapi.js";



export async function commandShowCached(state: State){
    console.log("Currently Cached Objects: ");
    state.pokeObj.showCache();
}

/////

export async function commandCatch(state: State, ...args: string[]){

    if (args.length < 1){
        throw new Error("Please specify the name of the not-pokemon you want to catch!")
    }
    const pokeName = args[0]
    console.log(`Throwing a Pokeball at ${pokeName}...`)
    try {
        const data: Pokemon = await state.pokeObj.fetchPokemon(pokeName);
        const chance = Math.random();
        if (chance >= .5){
            const powerLevel: number = data.base_experience;
            state.pokeDex.addPoke(pokeName,data, state.lastLocExplored, powerLevel) 
            console.log(`Gotcha! ${pokeName} was caught!`);  
        }
        else{
            console.log(`${pokeName} broke free from the ball!`)
            console.log(`Aww! It appeared to be caught!`)
            console.log(`${pokeName} has fled!`)
        }   
    }
    catch (err: any){
        throw new Error(
        `Error fetching poke info - ${err.message}`
    );
    };
}

/////

export async function commandCheckDex(state: State, ...args: string[]){
    const pokeName = args[0]
    console.log(`Checking info on ${pokeName}...`)
    try{
        const data = state.pokeDex.recPoke(pokeName);
        if (data !== undefined){
            console.log(`Name = ${data.pokeData.name}`)
            console.log(`ID = ${data.pokeData.id}`)
            console.log(`Power Level = ${data.powerLevel}`)
            console.log(`Location Caught = ${data.locCaught}`)
            //console.log(`HP = ${data.pokeData.stats[0].base_stat}`)
            console.log("Stats:")
            data.pokeData.stats.forEach(obj => {
                console.log(`|--${obj.stat.name} => ${obj.base_stat}`);
            })
            console.log("Types:")
            data.pokeData.types.forEach(obj =>{
                console.log(`|--${obj.type.name}`)
            })
        }
    }
    catch(err){
        console.log(`you haven't caught ${pokeName}`);
    }
}

/////

export async function commandCheckMon(state: State, ...args: string[]){
    const pokeName = args[0];
    console.log(`Listing Pokemon currently in your PC`);
    
    state.pokeDex.listPoke();
}

/////

export async function commandExit(state: State){
    console.log("Closing the Pokedex... Goodbye!");
    state.readLine.close();
    process.exit(0);
}

/////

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

/////

export async function commandHelp(state: State){
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n\n");
    for (const command of Object.values(state.avlCmds)){
        console.log(`${command.name}: ${command.description}`);
    }
}

/////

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

/////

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

/////
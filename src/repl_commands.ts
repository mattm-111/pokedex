import { State } from "./state.js"
import { PokeEntry, Pokemon } from "./pokestore.js";
import { Location, ShallowLocations } from "./pokeapi.js";
import { fstat, writeFileSync,  } from "node:fs";
import * as fs from 'fs/promises';



export async function commandShowCached(state: State){
    console.log("Currently Cached Objects: ");
    state.pokeObj.showCache();
}

/////

export async function commandCatch(state: State, ...args: string[]){


    if (args.length < 1){
        console.log("##########");  
        console.log("Please specify the name of the not-pokemon you want to catch!")
        console.log("##########");  
    }
    else {
        const pokeName = args[0]
        if (state.pokeDex.recPoke(pokeName)){
        console.log("##########");  
        console.log(`You already have a ${pokeName}!  Please release ${pokeName} if you want to catch another!`); 
        console.log("##########");    
        }
        else{
            
            try {
                const data: Pokemon = await state.pokeObj.fetchPokemon(pokeName);
                console.log(`##########\n\nThrowing a Pokeball at ${pokeName}...`)
                const chance = Math.round(Math.floor(Math.random() * 20))
                console.log(`|-${pokeName} grabbed a D20 and rolled a ${chance}`)
                if (chance <= 10){
                    const powerLevel: number = data.base_experience;
                    state.pokeDex.addPoke(pokeName,data, state.lastLocExplored, powerLevel) 
                    console.log(`|--${pokeName} failed its saving throw!!!`)
                    console.log(`|--Gotcha! ${pokeName} was caught!\n\n##########`);  
                }
                else{
                    console.log(`|--${pokeName} succeeded in its saving throw and broke free from the ball!!!`)
                    console.log(`|--Aww! It appeared to be caught!`)
                    console.log(`|--${pokeName} has fled!\n\n##########`)
                }   
            }
            catch (err: any){
                console.log(`Error fetching poke info - ${err.message}`)
            };
        }
    }
}

/////

export async function commandCheckDex(state: State, ...args: string[]){
    const pokeName = args[0]
    console.log("##########");  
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
            console.log("##########");  
        }
        else{
            console.log(`You haven't caught a ${pokeName}!`)
            console.log("##########");  
        }
    }
    catch(err){
        console.log(`unable to fetch: ${pokeName}`);
        console.log("##########");  
    }
}

/////

export async function commandCheckMon(state: State, ...args: string[]){
    const pokeName = args[0];
    console.log("##########")
    console.log(`Listing Pokemon currently in your PC`);
    state.pokeDex.listPoke();
    console.log("##########")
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
    console.log("##########")
    console.log(`Exploring Location ${locationName}`)
    try {
        
        const data: Location = await state.pokeObj.fetchLocation(locationName); 
        console.log("While exploring you found these not-pokemon!")   
        for (const [obj, value] of data.pokemon_encounters.entries()){
            console.log(`|-${value.pokemon.name}`);
        }
        console.log("##########")
        state.lastLocExplored = locationName;
  
    }
    catch (err){
        //throw new Error(
        console.log(`|-Cannot find location ${locationName} to explore! Check your map!\n##########`)
    
    };
}

/////

export async function commandHelp(state: State){
    console.log("##########")
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const command of Object.values(state.avlCmds)){
        console.log(`|-${command.name}: ${command.description}`);
    }
    console.log("##########")
}

/////

export async function commandMap(state: State){
    console.log("##########");  
    console.log("Getting Locations...")
    try {
        
        const data: ShallowLocations = await state.pokeObj.fetchLocations(state.nextLocationsURL);
        
        for (const obj of data.results){
            console.log(`|-${obj.name}`);
        }
        console.log("##########");  
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;
    }
    catch (err){
        console.log(`Error getting locations...${err}\n##########`);
    };
}

/////

export async function commandMapb(state: State){
    console.log("##########");  
    console.log("getting previous map locations");
    try {
        if (!state.prevLocationsURL) {
            throw new Error("No previous locations! Enter 'map' to begin exploring.")
        }
        const data: ShallowLocations = await state.pokeObj.fetchLocations(state.prevLocationsURL)
        for (const obj of data.results){
            console.log(obj.name);
        }
        console.log("##########");  
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;
        
    }
    catch (err) {
        console.log(`failure to get previous map locations... ${err}\n##########`);
    };
};

/////

export async function commandRelease(state: State, ...args: string[]){
    try {
        if (args.length >= 1){
            const pokeName = args[0]
            state.pokeDex.releasePoke(pokeName);
        }
        else {
            console.log("Please enter the name of the Pokemon you wish to release!\n##########")
        }
    }
    catch(err ) {
        console.log(`Error while releasing Pokemon: ${err}\n##########`)
    }
}

export async function commandSave(state: State) {
    try{
        state.readLine.pause();
        const jsonSave = <K, V>(map: Map<K,V>) => {return JSON.stringify([...map])}
      
        writeFileSync("./game1.json", jsonSave(state.pokeDex.myPC));
        console.log("game saved")
    }
    catch (err){
        console.log(`could not save game ${err}`)
    }
    state.readLine.resume();
}

export async function commandLoad(state: State){
    
    try {
        state.readLine.pause();
        const saveFile: string = await fs.readFile("./game1.json", `utf8`)
        const mapSave: Map<string, PokeEntry> = new Map(JSON.parse(saveFile))
        state.pokeDex.loadDex(mapSave)
    }
    catch(err){
        console.log(`unable to load: ${err}`)
    }
    state.readLine.resume();
}
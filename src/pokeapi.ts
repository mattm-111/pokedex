import { Cache, CacheEntry } from "./pokecache.js";
import { Pokemon } from "./pokestore.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cacheObj: Cache;
  constructor(cacheInterval:number) {
    this.cacheObj = new Cache(cacheInterval);
  }

  closeCache() {
    this.cacheObj.stopReapLoop();
  }

  async showCache() {
    this.cacheObj.showCache();
  }

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    const theURL = pageURL || `${PokeAPI.baseURL}/location-area?offset=0&&limit=20`;
    const cachedData = this.cacheObj.ret<ShallowLocations>(theURL);
    if (cachedData){
      //console.log("using cached data");
      return cachedData;
    }
     
    else {

      try {
        const resp = await fetch(theURL);

        if (!resp.ok){
          throw new Error(`Error! Error! ${resp.status}, ${resp.statusText}\n##########`);
        }

        const data: ShallowLocations = await resp.json();
        this.cacheObj.add(theURL, data);
        return data;

      } catch (err) {
        console.log(`Error fetching locations: ${err}\n#########`)
        return {results: [], next: "", previous:""};
      }
    }
  }



  async fetchLocation(locationName: string): Promise<Location> {
    const theURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cachedData = this.cacheObj.ret<Location>(theURL);
    if (cachedData){
      //console.log("using cached data");
      return cachedData;
    }
     
    else {

      try {
        const resp = await fetch(theURL);

        if (!resp.ok){
          throw new Error(`Error! Error! ${resp.status}, ${resp.statusText} - ${theURL}\n##########`);
        }

        const data: Location = await resp.json();
        this.cacheObj.add(theURL, data);
        return data;

      } catch (err) {
        throw new Error(
          `Error fetching locations: ${err as Error}\n###########`
        )
      }
    }
  }


  async fetchPokemon(pokeName: string){
    const theURL = `${PokeAPI.baseURL}/pokemon/${pokeName}`;
    const cachedData = this.cacheObj.ret<Pokemon>(theURL);
    if (cachedData){
      //console.log("using cached data");
      return cachedData;
    }
     
    else {

      try {
        const resp = await fetch(theURL);

        if (!resp.ok){
          
          throw new Error(`${resp.status}, ${resp.statusText} - ${theURL}`);
        }

        const data: Pokemon = await resp.json();
        this.cacheObj.add(theURL, data);
        return data;

      } catch (err) {
        throw new Error(
          `Error fetching Pokemon: ${err as Error}\n##########`
        )
      }
    }

  }


}

export type ShallowLocations = {
  results: {name: string, url: string}[];
  next: string;
  previous: string;
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};




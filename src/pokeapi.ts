import { Cache, CacheEntry } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  private cacheObj = new Cache (
    new Map<string, CacheEntry<any>>,
    undefined,
    5000,
  )

    
  

  constructor() {}

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    const theURL = pageURL || `${PokeAPI.baseURL}/location-area?offset=0&&limit=20`;
    this.cacheObj.forDebug();  //for debug del me

    if (this.cacheObj.ret(theURL)){
      console.log("using cached data");
      return this.cacheObj.ret(theURL) as ShallowLocations;
    }
     
    else {

      try {
        const resp = await fetch(theURL);

        if (!resp.ok){
          throw new Error(`Error! Error! ${resp.status}, ${resp.statusText}`);
        }

        const data: ShallowLocations = await resp.json();
        this.cacheObj.add(theURL, data);
        return data;

      } catch (err) {
        console.log(`Error fetching locations: ${err}`)
        return {results: [], next: "", previous:""};
      }
    }
  }
}


//   async fetchLocation(locationName: string): Promise<Location> {
//     // implement this
//   }
// }

export type ShallowLocations = {
  results: {name: string, url: string}[];
  next: string;
  previous: string;
};

// export type Location = {
//   // add properties here
// };
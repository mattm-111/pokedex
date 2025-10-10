import { Cache, CacheEntry } from "./pokecache.js";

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
      console.log("using cached data");
      return cachedData;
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



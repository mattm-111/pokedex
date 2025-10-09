export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    const theURL = pageURL || `${PokeAPI.baseURL}/location-area?limit=20&&offset=0`;
    
    try {
      const resp = await fetch(theURL);
      if (!resp.ok){
        throw new Error(`Error! Error! ${resp.status}, ${resp.statusText}`);
      }
      const data: ShallowLocations = await resp.json();

      return data;
 
        
      
    } catch (err) {
      console.log(`Error fetching locations: ${err}`)
      return {results: [], next: "", previous:""};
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
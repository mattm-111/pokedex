
export type PokeEntry = {
    pokeData: Pokemon;
    locCaught: string;
    powerLevel: number;
}

export type Pokemon = {
    name: string;
    id: number;
    height: number;
    weight: number;
    stats: Array<{
        base_stat: number;
        effort?: number;
        stat: {
            name: string;
            url?: string;
        };
    }>;
    types: Array<{
        slot?: number;
        type: {
        name: string;
        url?: string;
        };
    }>;
    base_experience: number;
    locCaught?: string;
}

export class PokeStore{
    myPC = new Map<string, PokeEntry>();
    constructor(){}


    addPoke(name: string, data:Pokemon, locCaught: string, powerLevel: number){
        
        // let pokeCharSheet: Pokemon = {
        //     name: data.name,
        //     id: data.id,
        //     height: data.height,
        //     weight: data.weight,
        //     stats:[
        //         {
        //             base_stat: data.stats[0].base_stat,
        //             stat:{name: "HP"},
        //         },
        //         {
        //             base_stat: data.stats[1].base_stat,
        //             stat:{name: "Attack"},
        //         },
        //         {
        //             base_stat: data.stats[2].base_stat,
        //             stat:{name: "Defense"},
        //         },
        //         {
        //             base_stat: data.stats[3].base_stat,
        //             stat:{name: "Special-Attack"},
        //         },
        //         {
        //             base_stat: data.stats[4].base_stat,
        //             stat:{name: "Special-Defense"},
        //         },
        //         {
        //             base_stat: data.stats[5].base_stat,
        //             stat:{name: "Speed"},
        //         },
        //     ],
        //     types:[{type:{name:"temp"}}],
        //     base_experience: data.base_experience,
        //     locCaught: locCaught,
        // }
        // if (data.types && data.types.length === 1 && pokeCharSheet.types){
        //     pokeCharSheet.types.push({type:{name: data.types[0].type.name}});
        // }
        // else if(data.types && data.types.length === 2 && pokeCharSheet.types){
        //     pokeCharSheet.types.push({type:{name: data.types[0].type.name}});
        //     pokeCharSheet.types.push({type:{name: data.types[1].type.name}});
        // }
        // else {
        //     throw new Error(`failed to send to box`);
        // };

        const entryStore: PokeEntry = {
            pokeData: data,
            locCaught: locCaught,
            powerLevel: powerLevel,
        }
        this.myPC.set(name,entryStore);

    }

    recPoke(name:string): PokeEntry | undefined{
        
            if (this.myPC.get(name)){
            return this.myPC.get(name)
            }
            //else{console.log("unable to fetch Pokemon")}
    }

    listPoke(){
        if (this.myPC.size !== 0){
            for (const mons of this.myPC.keys()) {
                console.log(`|--${mons}`);
            }
        }
        else {
            console.log("Dex is empty!")
        }
    }

    releasePoke(name: string){
        if (this.myPC.get(name)){
            this.myPC.delete(name);
            console.log("##########");  
            console.log(`${name} was released.  Bye ${name}!!!`);
            console.log("##########");  
        }
        else {
            console.log("##########");  
            console.log(`You haven't caught a ${name}!!!`);
            console.log("##########");  
        }
    }

    loadDex(mapfile: Map<string, PokeEntry>){
        for (const [k, v] of this.myPC.entries()){
            this.myPC.delete(k)
        }
        this.myPC = mapfile;

    }


}
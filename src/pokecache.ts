


export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}


export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(
            cache: Map<string, CacheEntry<any>>,
            reapIntervalId: NodeJS.Timeout | undefined,
            interval: number){
        this.#cache = cache;
        this.#reapIntervalId = reapIntervalId
        this.#interval = interval
    };


    add<T>(key: string, val: T){
        const obj: CacheEntry<T> = {createdAt: Date.now(), val: val}
        this.#cache.set(key, obj);
        
    }

    ret<T>(key: string): T | undefined{
            const obj =  this.#cache.get(key);
            return (!obj) ? undefined : obj.val;
    }

    forDebug<T>(){
        console.log(this.#cache)

    }

    


    #reap(){


    }


    #startReapLoop(){

    }


}



export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}


export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number

    constructor(interval: number){
        this.#interval = interval
        this.#startReapLoop();
    };


    add<T>(key: string, val: T){
        const obj: CacheEntry<T> = {createdAt: Date.now(), val: val}
        this.#cache.set(key, obj);
        
    }

    ret<T>(key: string): T | undefined{
            const obj =  this.#cache.get(key);
            return (!obj) ? undefined : obj.val;
    }

    showCache<T>(){
        console.log(this.#cache)

    }

    
    #reap(){
        const keysToPurge = []
        for (const [key, value] of this.#cache.entries()) {
            if (value.createdAt < (Date.now() - this.#interval)){
                keysToPurge.push(key);
            }
        }
        for (const key of keysToPurge) {
            this.#cache.delete(key);
        }
    }


    #startReapLoop(){
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);

    }

    stopReapLoop(){
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }




}
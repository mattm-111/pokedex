

export function cleanInput(input: string): string[] {
    const cleanArray = [];
    const dirtyArray = (input.toLowerCase()).split(" ");
    for (const word of dirtyArray){
         if (word.trim()){
            cleanArray.push(word.trim());
        };
    };
    return cleanArray;
}

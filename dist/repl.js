export function cleanInput(input) {
    const cleanArray = [];
    const dirtyArray = (input.toLowerCase()).split(" ");
    for (const word of dirtyArray) {
        cleanArray.push(word.trim());
    }
    ;
    return cleanArray;
}

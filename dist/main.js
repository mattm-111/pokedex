"use strict";
function cleanInput(input) {
    const cleanArray = [];
    const dirtyArray = (input.toLowerCase()).split(" ");
    for (const word of dirtyArray) {
        if (word.trim()) {
            cleanArray.push(word.trim());
        }
        ;
    }
    ;
    return cleanArray;
}
function main() {
    console.log("Hello, world!");
    const testString = "hello   this   is a   test   string";
    console.log(cleanInput(testString));
}
main();

import readline from 'node:readline';

export function startREPL() {
    const readInput  = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Legally Distinct Pokedex :> ",
      })
    readInput.prompt();
    readInput.on('line', async (input: string) => {
        if (input === "") {
            readInput.prompt();
            return;
        }
        else {
            console.log(`Your command was: ${cleanInput(input)[0]}`);
            readInput.prompt();
        }
    });  

};


export function cleanInput(input: string): string[] {
    const cleanArray = (input.toLowerCase()).split(" ");
    return cleanArray.filter((word) => word !== "");
};





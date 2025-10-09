import readline from 'node:readline';
import { getCommands } from './command_reg.js';

export function startREPL() {
    const readInput  = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Legally Distinct Pokedex :> ",
      })
    readInput.prompt();
    readInput.on('line', async (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            readInput.prompt();
            return;
        }

        const inputCmd = words[0];
        const avlCommands = getCommands();
        if (!avlCommands[inputCmd]){
            console.log("Unknown command,  try 'help'");
            readInput.prompt();
            return;
        }
        try {
            avlCommands[inputCmd].callback(avlCommands);     
        } catch (error) {
            console.log(error);
        };
        readInput.prompt();
    });
};



export function cleanInput(input: string): string[] {
    const cleanArray = (input.toLowerCase()).split(" ");
    return cleanArray.filter((word) => word !== "");
};





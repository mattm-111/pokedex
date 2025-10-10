

import { State } from './state.js';

export async function startREPL(stateObj: State) {    
    stateObj.readLine.prompt()
    stateObj.readLine.on('line', async (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            stateObj.readLine.prompt();
            return;
        }
        const inputCmd = words[0];
        const stateArgs = words.slice(1);

        const stateCmd = stateObj.avlCmds[inputCmd];
        

        
        if (!stateCmd){
            console.log("Unknown command,  try 'help'");
            stateObj.readLine.prompt();
            return;
        }
        try {
            (words.length === 2) ? await stateCmd.callback(stateObj, ...stateArgs) : await stateCmd.callback(stateObj);
                 
        } catch (error) {
            console.log(error);
        };
        stateObj.readLine.prompt();
    });
};



export function cleanInput(input: string): string[] {
    const cleanArray = (input.toLowerCase()).split(" ");
    return cleanArray.filter((word) => word !== "");
};





import { CLICommand } from "./command_type.js";


export function commandHelp(commands: Record<string, CLICommand>){
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n\n");
    for (const command of Object.values(commands)){
        console.log(`${command.name}: ${command.description}`);
    }

}


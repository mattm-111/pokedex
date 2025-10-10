import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandShowCached } from "./command_cache.js";
import { commandExplore } from "./command_explore.js";

import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp,
    },
    map: {
      name: "map",
      description: "lists locations, re-run the command to list the next locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "list previous batch of locations",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "explore an area and look for not pokemon!",
      callback: commandExplore,
    },
    show_cache: {
      name: "show_cache",
      description: "Shows cached objects",
      callback: commandShowCached,
    }
  };
}
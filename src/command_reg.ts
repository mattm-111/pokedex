
import { CLICommand } from "./state.js";
import {
  commandExit,
  commandHelp,
  commandMap,
  commandMapb,
  commandShowCached,
  commandExplore,
  commandCheckDex,
  commandCheckMon,
  commandCatch,
  commandRelease,
  commandSave,
  commandLoad,
} from "./repl_commands.js"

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
      description: "Lists locations, re-run the command to list the next locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "List previous batch of locations",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "Explore an area and look for not-Pokemon!",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a not-Pokemon!",
      callback: commandCatch,
    },
    dex: {
      name: "dex",
      description: "Check the not-Pokemon you have caught",
      callback: commandCheckMon,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a not-Pokemon you have caught",
      callback: commandCheckDex,
    },
    release: {
      name: "release",
      description: "Release a not-Pokemon you have caught",
      callback: commandRelease,
    },
    save: {
      name: "save",
      description: "save game",
      callback: commandSave,
    },
    load: {
      name: "load",
      description: "load game",
      callback: commandLoad,
    },
    show_cache: {
      name: "show_cache",
      description: "Shows cached objects",
      callback: commandShowCached,
    }
  };
}
import { initState } from "./state.js";
import {  startREPL } from "./repl.js";



function main() {
  const stateObj = initState();
  startREPL(stateObj);
}

main();
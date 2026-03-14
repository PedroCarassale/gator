import { readConfig, setUser } from "./config";

type CommandHandler = (cmdName: string, ...args: string[]) => void;

function handlerLogin(cmdName: string, ...args: string[]): Error | string {
  if (args.length == 0) return new Error("Must pass a username");

  const name = args[0];
  setUser(name);

  return `User set to ${name}`;
}

function main() {
  setUser("Pedro");

  console.log(readConfig());
}

main();

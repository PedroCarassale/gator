import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

const configPath = path.join(os.homedir(), ".gatorconfig.json");

export function readConfig(): Config {
  const raw = fs.readFileSync(configPath, "utf-8");
  return validateConfig(JSON.parse(raw));
}

export function setUser(user: string) {
  const actualConfig = readConfig();
  const newConfig: Config = {
    dbUrl: actualConfig.dbUrl,
    currentUserName: user,
  };

  writeConfig(newConfig);
}

function writeConfig(conf: Config) {
  fs.writeFileSync(
    configPath,
    JSON.stringify(
      { db_url: conf.dbUrl, current_user_name: conf.currentUserName },
      null,
      2,
    ),
  );
}

function validateConfig(rawConfig: Record<string, string>): Config {
  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}

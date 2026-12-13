import { PullRequest, UpdatePackageResult } from "@unownplain/anthelion-komac";
import { z } from "zod";
declare class Logger {
  private logs;
  log(line: string): void;
  blankLine(): void;
  logUpdateResult(result: UpdatePackageResult): void;
  stateMatches(): void;
  flush(): void;
  run(shard: string): void;
  duration(shard: string, milliseconds: number): void;
  present(version: string): void;
  prExists(pr: PullRequest): void;
  error(shard: string, error: unknown): void;
  details(version: string, urls: Array<string>): void;
}
declare function compareVersions(a: string, b: string): number;
declare function parseString(value: unknown): string;
declare function getShardTarget(shardName: string): {
  packageIdentifier: string;
  font: boolean;
};
declare function getPath(value: unknown, path: string): string;
declare function getPath<T>(value: unknown, path: string, schema: z.ZodType<T>): T;
type TemplateValues = {
  version: string;
  packageVersion?: string;
};
declare function isHttpUrl(value: string): boolean;
declare function resolveValuePlaceholders(template: string, values: TemplateValues): string;
declare function htmlRegex(parts: TemplateStringsArray, ...values: Array<string>): RegExp;
declare function match(value: unknown, regex: RegExp, errorMessage?: string): {
  groups: [string, ...string[]];
  captures: {
    [key: string]: string;
  };
};
declare function isStateMatching(options: {
  packageIdentifier: string;
  state: string;
  ignoreQuotes?: boolean;
}): Promise<boolean | undefined>;
declare function checkVersionInRepo(options: {
  version: string;
  packageIdentifier: string;
  logger?: Logger;
  font?: boolean;
  ignoreOtherPrs?: boolean;
}): Promise<boolean>;
declare const updateVersionState: typeof commitVersionState;
declare function commitVersionState(options: {
  packageIdentifier: string;
  state: string;
}): Promise<void>;
declare function normalizeVersion(version: string, remove?: string): string;
type TemplateValue = string | number | bigint | boolean | null | undefined;
declare function dedent(strings: TemplateStringsArray, ...values: Array<TemplateValue>): string;
export { dedent as a, htmlRegex as c, match as d, normalizeVersion as f, updateVersionState as h, compareVersions as i, isHttpUrl as l, resolveValuePlaceholders as m, TemplateValues as n, getPath as o, parseString as p, checkVersionInRepo as r, getShardTarget as s, Logger as t, isStateMatching as u };
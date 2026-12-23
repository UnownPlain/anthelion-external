import { PullRequest, UpdatePackageResult } from "@unownplain/anthelion-komac";
import { z } from "zod";
export declare class Logger {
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
export declare function compareVersions(a: string, b: string): number;
export declare function parseString(value: unknown): string;
export declare function getShardTarget(shardName: string): {
  packageIdentifier: string;
  font: boolean;
};
export declare function getPath(value: unknown, path: string): string;
export declare function getPath<T>(value: unknown, path: string, schema: z.ZodType<T>): T;
export type TemplateValues = {
  version: string;
  packageVersion?: string;
};
export declare function isHttpUrl(value: string): boolean;
export declare function resolveValuePlaceholders(template: string, values: TemplateValues): string;
export declare function htmlRegex(parts: TemplateStringsArray, ...values: Array<string>): RegExp;
export declare function match(value: unknown, regex: RegExp, errorMessage?: string): {
  groups: [string, ...string[]];
  captures: {
    [key: string]: string;
  };
};
export declare function isStateMatching(options: {
  packageIdentifier: string;
  state: string;
  ignoreQuotes?: boolean;
}): Promise<boolean | undefined>;
export declare function checkVersionInRepo(options: {
  version: string;
  packageIdentifier: string;
  logger?: Logger;
  font?: boolean;
  ignoreOtherPrs?: boolean;
}): Promise<boolean>;
export declare const updateVersionState: typeof commitVersionState;
declare function commitVersionState(options: {
  packageIdentifier: string;
  state: string;
}): Promise<void>;
export declare function normalizeVersion(version: string, remove?: string): string;
type TemplateValue = string | number | bigint | boolean | null | undefined;
export declare function dedent(strings: TemplateStringsArray, ...values: Array<TemplateValue>): string;
export {};
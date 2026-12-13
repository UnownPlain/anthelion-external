import { z } from "zod";
import { a as getReleaseByTag, r as getLatestRelease } from "./github2.js";
import { c as htmlRegex, d as match, i as compareVersions, o as getPath, p as parseString } from "./helpers2.js";
import { r as defineShard } from "./shard2.js";
import { s as pageMatch } from "./strategies2.js";
declare const helpers: Readonly<{
  ky: import("ky").KyInstance;
  z: typeof z;
  compareVersions: typeof compareVersions;
  getPath: typeof getPath;
  htmlRegex: typeof htmlRegex;
  match: typeof match;
  parseString: typeof parseString;
  getGithubClient: () => Promise<import("@octokit/core").Octokit & {
    paginate: import("@octokit/plugin-paginate-rest").PaginateInterface;
  } & import("@octokit/plugin-paginate-graphql").paginateGraphQLInterface & import("@octokit/plugin-rest-endpoint-methods").Api & import("@octokit/plugin-retry").RetryPlugin>;
  getLatestRelease: typeof getLatestRelease;
  getReleaseByTag: typeof getReleaseByTag;
  getKomac: () => Promise<import("@unownplain/anthelion-komac").Komac>;
  targetRepository: {
    owner: string;
    repo: string;
    branch: string;
  };
  pageMatch(options: Parameters<typeof pageMatch>[0]): Promise<{
    version: string;
    groups: [string, ...string[]];
    captures: {
      [key: string]: string;
    };
  }>;
  releaseNotesToPlainText(content: string, format: 'markdown' | 'html'): Promise<string | null>;
}>;
type DefineShard = typeof defineShard;
declare global {
  const defineShard: DefineShard;
  const Anthelion: typeof helpers;
}
export {};
import { releaseNotesToPlainText } from "@unownplain/anthelion-komac";
import { z } from "zod";
import { getLatestFileCommit, getLatestRelease, getLatestReleaseFromRedirect, getReleaseByTag } from "./github2.js";
import { compareVersions, getPath, htmlRegex, isStateMatching, match, parseString } from "./helpers2.js";
import { defineShard } from "./shard2.js";
import { pageMatch } from "./strategies2.js";
declare const helpers: Readonly<{
  ky: import("ky").KyInstance;
  z: typeof z;
  compareVersions: typeof compareVersions;
  getPath: typeof getPath;
  htmlRegex: typeof htmlRegex;
  isStateMatching: typeof isStateMatching;
  match: typeof match;
  parseString: typeof parseString;
  github: import("@octokit/core").Octokit & {
    paginate: import("@octokit/plugin-paginate-rest").PaginateInterface;
  } & import("@octokit/plugin-paginate-graphql").paginateGraphQLInterface & import("@octokit/plugin-rest-endpoint-methods").Api & import("@octokit/plugin-retry").RetryPlugin;
  getLatestFileCommit: typeof getLatestFileCommit;
  getLatestRelease: typeof getLatestRelease;
  getLatestReleaseFromRedirect: typeof getLatestReleaseFromRedirect;
  getReleaseByTag: typeof getReleaseByTag;
  komac: import("@unownplain/anthelion-komac").Komac;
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
  releaseNotesToPlainText: typeof releaseNotesToPlainText;
}>;
type DefineShard = typeof defineShard;
declare global {
  const defineShard: DefineShard;
  const Anthelion: typeof helpers;
}
export {};
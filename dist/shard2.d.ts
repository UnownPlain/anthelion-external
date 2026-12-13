import { InstallerOverrides } from "@unownplain/anthelion-komac";
import { z } from "zod";
import { i as getLatestReleaseFromRedirect, r as getLatestRelease } from "./github2.js";
import { a as json, c as redirectMatch, d as tauri, f as toDesktop, i as electronBuilder, l as sortVersions, m as yaml, o as msDownloadCenter, p as xml, r as appinstaller, s as pageMatch, u as sourceforge } from "./strategies2.js";
import { r as ReleaseNotesInput } from "./release-notes2.js";
declare const urlsSchema: z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
  url: z.ZodString;
  overrides: z.ZodOptional<z.ZodType<InstallerOverrides, InstallerOverrides, z.core.$ZodTypeInternals<InstallerOverrides, InstallerOverrides>>>;
  nestedInstallerMatches: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>]>>;
declare const versionSchema: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
  source: z.ZodEnum<{
    display: "display";
    file: "file";
    fontVersion: "fontVersion";
    product: "product";
  }>;
}, z.core.$strip>]>;
declare const discoverySchema: z.ZodObject<{
  version: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
    source: z.ZodEnum<{
      display: "display";
      file: "file";
      fontVersion: "fontVersion";
      product: "product";
    }>;
  }, z.core.$strip>]>;
  data: z.ZodOptional<z.ZodUnknown>;
}, z.core.$strict>;
declare const resolvedNotes: z.ZodObject<{
  releaseNotes: z.ZodOptional<z.ZodString>;
  releaseNotesUrl: z.ZodOptional<z.ZodURL>;
}, z.core.$strict>;
type Version = z.infer<typeof versionSchema>;
type Discovery = z.infer<typeof discoverySchema>;
type Result<F> = F extends ((...args: Array<never>) => infer R) ? Awaited<R> : never;
type Contexts = {
  'github-release': {
    github: Result<typeof getLatestRelease | typeof getLatestReleaseFromRedirect>;
  };
  'github-commit': {
    github: {
      commit: string;
    };
  };
  'page-match': Result<typeof pageMatch>;
  'redirect-match': Result<typeof redirectMatch>;
  tauri: Result<typeof tauri>;
  todesktop: Result<typeof toDesktop>;
  'ms-download-center': Result<typeof msDownloadCenter>;
  xml: Result<typeof xml>;
  json: {
    data: unknown;
  };
  yaml: {
    data: unknown;
  };
};
type Repository = {
  owner: string;
  repo: string;
};
type ApiRelease = Repository & ({
  method: 'api-latest';
} | {
  method: 'api-list' | 'api-sort';
  kind?: 'stable' | 'prerelease' | 'all';
  perPage?: number;
  tagRegex?: RegExp;
});
type AutoSource = {
  strategy: 'github-release';
  github: ApiRelease & {
    assetRegex: RegExp;
  };
  urls?: never;
} | {
  strategy: 'github-release';
  github: ApiRelease & {
    assetRegex?: never;
  };
} | {
  strategy: 'redirect-match';
  redirectMatch: Parameters<typeof redirectMatch>[0];
} | {
  strategy: 'appinstaller';
  appinstaller: Parameters<typeof appinstaller>[0];
} | {
  strategy: 'electron-builder';
  electronBuilder: Parameters<typeof electronBuilder>[0];
} | {
  strategy: 'todesktop';
  todesktop: Parameters<typeof toDesktop>[0];
} | {
  strategy: 'tauri';
  tauri: Parameters<typeof tauri>[0];
} | {
  strategy: 'ms-download-center';
  msDownloadCenter: Parameters<typeof msDownloadCenter>[0];
};
type Source = AutoSource | {
  strategy: 'github-release';
  github: Repository & {
    method?: 'redirect';
    tagRegex?: RegExp;
    assetRegex?: never;
  };
} | {
  strategy: 'github-commit';
  github: Repository & {
    branch?: string;
    path: string;
  };
} | {
  strategy: 'static';
  version: Version;
} | {
  strategy: 'json';
  json: Parameters<typeof json>[0];
} | {
  strategy: 'xml';
  xml: Parameters<typeof xml>[0];
} | {
  strategy: 'yaml';
  yaml: Parameters<typeof yaml>[0];
} | {
  strategy: 'sourceforge';
  sourceforge: Parameters<typeof sourceforge>[0];
} | {
  strategy: 'page-match';
  pageMatch: Parameters<typeof pageMatch>[0];
} | {
  strategy: 'sort-versions';
  sortVersions: Parameters<typeof sortVersions>[0];
};
type State = {
  source: 'value';
  value: string;
} | {
  source: 'response-header';
  url: string;
  header: string;
  method?: 'head' | 'get';
};
type Notes = NonNullable<ReleaseNotesInput>;
type ExplicitNotes = Exclude<Notes, {
  source: 'github';
}> | (Extract<Notes, {
  source: 'github';
}> & Repository & {
  tag: string;
});
type MaybePromise<T> = T | Promise<T>;
type Callback<C, T> = (context: C) => MaybePromise<T>;
type Detected = {
  version: string;
};
type Urls<C> = z.input<typeof urlsSchema> | Callback<C & {
  packageVersion: string;
}, z.input<typeof urlsSchema>>;
type Fields<C, N, Later = C & {
  packageVersion: string;
}> = {
  version?: Version | Callback<C, Version>;
  versionRemove?: string;
  state?: State | Callback<Later, string>;
  replace?: boolean | Callback<Later, boolean>;
  skipPrCheck?: boolean;
  ignoreOtherPrs?: boolean;
  releaseNotes?: N | Callback<Later, N | z.input<typeof resolvedNotes>>;
};
type Builtin<S = Source> = S extends Source ? Definition<S, Detected & (S['strategy'] extends keyof Contexts ? Contexts[S['strategy']] : unknown)> : never;
type Definition<S extends Source, C> = S & Fields<C, S['strategy'] extends 'github-release' ? Notes : ExplicitNotes> & (S extends AutoSource ? {
  urls?: Urls<C>;
} : {
  urls: Urls<C>;
});
type Custom<R extends Discovery, C = Detected & Pick<R, Extract<keyof R, 'data'>>> = Fields<C, ExplicitNotes> & {
  strategy: () => MaybePromise<R>;
  urls: Urls<C>;
};
type Shard = (Source | {
  strategy: () => MaybePromise<Discovery>;
}) & Fields<Detected, Notes> & {
  urls?: Urls<Detected>;
};
declare function defineShard<R extends Discovery>(definition: Custom<R>): Custom<R>;
declare function defineShard(definition: Builtin): Builtin;
export { resolvedNotes as a, discoverySchema as i, Version as n, urlsSchema as o, defineShard as r, versionSchema as s, Shard as t };
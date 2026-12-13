import { z } from "zod";
type MatchStrategyOptions = {
  url: string;
  regex: RegExp;
};
type Feed = {
  url: string;
  path: string;
};
type JsonOptions = Feed & ({
  method?: 'get';
  body?: never;
} | {
  method: 'post';
  body?: z.JSONType;
});
declare function json(options: JsonOptions): Promise<{
  version: string;
  data: unknown;
}>;
declare function yaml(options: Feed): Promise<{
  data: unknown;
  version: string;
}>;
declare function xml(options: Feed): Promise<{
  version: string;
  data: Record<string, any>;
}>;
declare function appinstaller(options: {
  url: string | Array<string>;
}): Promise<{
  version: string;
  urls: string[];
}>;
declare function electronBuilder(options: {
  url: string;
}): Promise<{
  version: string;
  urls: string[];
}>;
declare function tauri(options: {
  url: string;
  platforms?: Array<string>;
}): Promise<{
  version: string;
  urls: string[];
  data: {
    version: string;
    url: string;
  };
} | {
  version: string;
  urls: string[];
  data: {
    version: string;
    platforms: Record<string, {
      url: string;
    }>;
  };
}>;
declare function toDesktop(options: {
  appId: string;
}): Promise<{
  version: string;
  urls: string[];
  data: {
    version: string;
    artifacts: Record<string, unknown>;
  };
}>;
declare function msDownloadCenter(options: {
  id: number;
  regex?: RegExp;
}): Promise<{
  version: string;
  urls: string[];
  data: {
    dlcDetailsView: {
      downloadFile: {
        name: string;
        url: string;
        version: string;
      }[];
    };
  };
}>;
declare function pageMatch(options: MatchStrategyOptions & {
  accept?: string;
}): Promise<{
  version: string;
  groups: [string, ...string[]];
  captures: {
    [key: string]: string;
  };
}>;
declare function redirectMatch(options: Omit<MatchStrategyOptions, 'url'> & {
  url: Array<string>;
  method?: 'head' | 'get';
  maxRedirects?: number;
}): Promise<{
  version: string;
  urls: string[];
  captures: {
    [key: string]: string;
  };
}>;
declare function sortVersions(options: MatchStrategyOptions): Promise<{
  version: string;
}>;
type SourceForgeOptions = {
  method?: 'json';
  project: string;
  platform?: 'windows' | 'mac' | 'linux';
  regex: RegExp;
} | {
  method: 'rss';
  project: string;
  file?: string;
};
declare function sourceforge(options: SourceForgeOptions): Promise<{
  version: string;
}>;
export { json as a, redirectMatch as c, tauri as d, toDesktop as f, electronBuilder as i, sortVersions as l, yaml as m, SourceForgeOptions as n, msDownloadCenter as o, xml as p, appinstaller as r, pageMatch as s, MatchStrategyOptions as t, sourceforge as u };
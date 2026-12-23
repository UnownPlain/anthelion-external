import { z } from "zod";
export type MatchStrategyOptions = {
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
export declare function json(options: JsonOptions): Promise<{
  version: string;
  data: unknown;
}>;
export declare function yaml(options: Feed): Promise<{
  data: unknown;
  version: string;
}>;
export declare function xml(options: Feed): Promise<{
  version: string;
  data: Record<string, any>;
}>;
export declare function appinstaller(options: {
  url: string | Array<string>;
}): Promise<{
  version: string;
  urls: string[];
}>;
export declare function electronBuilder(options: {
  url: string;
}): Promise<{
  version: string;
  urls: string[];
}>;
export declare function tauri(options: {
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
export declare function toDesktop(options: {
  appId: string;
}): Promise<{
  version: string;
  urls: string[];
  data: {
    version: string;
    artifacts: Record<string, unknown>;
  };
}>;
export declare function msDownloadCenter(options: {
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
export declare function pageMatch(options: MatchStrategyOptions & {
  accept?: string;
}): Promise<{
  version: string;
  groups: [string, ...string[]];
  captures: {
    [key: string]: string;
  };
}>;
export declare function redirectMatch(options: Omit<MatchStrategyOptions, 'url'> & {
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
export declare function sortVersions(options: MatchStrategyOptions): Promise<{
  version: string;
}>;
export type SourceForgeOptions = {
  method?: 'json';
  project: string;
  platform?: 'windows' | 'mac' | 'linux';
  regex: RegExp;
} | {
  method: 'rss';
  project: string;
  file?: string;
};
export declare function sourceforge(options: SourceForgeOptions): Promise<{
  version: string;
}>;
export {};
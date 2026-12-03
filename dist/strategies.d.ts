import "./release-notes2.js";
import { z } from "zod";
declare const sourceforgeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
  project: z.ZodString;
  method: z.ZodOptional<z.ZodDefault<z.ZodLiteral<"json">>>;
  platform: z.ZodOptional<z.ZodDefault<z.ZodEnum<{
    linux: "linux";
    mac: "mac";
    windows: "windows";
  }>>>;
  regex: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
  project: z.ZodString;
  method: z.ZodLiteral<"rss">;
  file: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "method">;
type SourceForgeOptions = z.infer<typeof sourceforgeSchema>;
export type MatchStrategyOptions = {
  url: string;
  regex: RegExp;
};
export declare function json(options: {
  url: string;
  path: string;
  method?: 'get' | 'post';
  body?: unknown;
}): Promise<{
  version: string;
  data: unknown;
}>;
export declare function xml(options: {
  url: string;
  path: string;
}): Promise<{
  version: string;
  data: Record<string, any>;
}>;
export declare function appinstaller(options: {
  url: string | string[];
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
  platforms?: string[];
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
export declare function pageMatch(options: MatchStrategyOptions): Promise<{
  version: string;
  groups: [string, ...string[]];
  captures: {
    [key: string]: string;
  };
}>;
export declare function redirectMatch(options: Omit<MatchStrategyOptions, 'url'> & {
  url: string[];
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
export declare function sourceforge(options: SourceForgeOptions): Promise<{
  version: string;
}>;
export {};
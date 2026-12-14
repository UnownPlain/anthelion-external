import "./globals2.js";
import { t as Shard } from "./shard2.js";
export type PackageJob = {
  name: string;
  load: () => Shard | Promise<Shard>;
};
export declare function loadGroup(path: string): Promise<Record<string, Shard>>;
export declare function packageJobs(directory: string, ids?: Array<string>): Promise<PackageJob[]>;
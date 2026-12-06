import { localApi } from "./local";
import { remoteApi } from "./remote";
import type { ContentApi } from "./types";

/** التبديل بين التنفيذين عبر متغير البيئة DATA_SOURCE (REQ-24). */
export const api: ContentApi = process.env.DATA_SOURCE === "remote" ? remoteApi : localApi;

export * from "./types";

import type { Strings } from "./context";
import type { LanguageCode } from "./languages";
import en from "./en.json";

// Only the build reads these files. A page ships with its own language and nothing else.
export const strings: Partial<Record<LanguageCode, Strings>> = { en };

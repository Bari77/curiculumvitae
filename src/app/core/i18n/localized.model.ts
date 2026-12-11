export type Lang = "fr" | "en";

export interface Localized<T = string> {
    fr: T;
    en: T;
}

export type MaybeLocalized<T = string> = T | Localized<T>;

import { Localized } from "@core/i18n/localized.model";
import { ShowcaseLevel } from "@core/navigation/view.store";
import { Highlight } from "@features/cv/models/cv.model";

export type ByLevel<T> = Record<ShowcaseLevel, T>;

export interface ShowcaseFeature extends ByLevel<Localized> {
    title: Localized;
}

export interface ShowcaseEntry {
    id: string;
    facts?: Highlight[];
    intro: ByLevel<Localized>;
    features: ShowcaseFeature[];
    impressive?: Localized<string[]>;
}

export interface Showcase {
    intro: ByLevel<Localized>;
    projects: ShowcaseEntry[];
}

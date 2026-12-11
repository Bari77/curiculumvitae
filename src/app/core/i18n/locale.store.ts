import { computed, effect, Injectable, signal } from "@angular/core";
import { Lang, MaybeLocalized } from "./localized.model";
import { UI_LABELS, UiLabelKey } from "./ui-labels";

const STORAGE_KEY = "cv.lang";

@Injectable({ providedIn: "root" })
export class LocaleStore {
    public readonly lang = computed(() => this.$lang());
    public readonly otherLang = computed<Lang>(() => (this.$lang() === "fr" ? "en" : "fr"));
    public readonly dateLocale = computed(() => (this.$lang() === "fr" ? "fr-FR" : "en-GB"));

    private readonly $lang = signal<Lang>(LocaleStore.initialLang());

    public constructor() {
        effect(() => {
            const lang = this.$lang();
            document.documentElement.lang = lang;
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch {
                /* storage unavailable */
            }
        });
    }

    public toggle(): void {
        this.$lang.set(this.otherLang());
    }

    public set(lang: Lang): void {
        this.$lang.set(lang);
    }

    /** Resolves a localized value for the current language (reactive when read in a template). */
    public readonly t = <T>(value: MaybeLocalized<T> | undefined | null): T => {
        if (value && typeof value === "object" && "fr" in value && "en" in value) {
            return value[this.$lang()];
        }
        return value as T;
    };

    /** UI label for the current language. */
    public readonly label = (key: UiLabelKey): string => {
        const value = UI_LABELS[key][this.$lang()];
        return Array.isArray(value) ? value.join(" ") : value;
    };

    public readonly levelLabel = (level: number): string => UI_LABELS.levels[this.$lang()][level] ?? "";

    private static initialLang(): Lang {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "fr" || saved === "en") {
                return saved;
            }
        } catch {
            /* storage unavailable */
        }
        return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
    }
}

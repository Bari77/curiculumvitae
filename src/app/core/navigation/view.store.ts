import { computed, DestroyRef, inject, Injectable, signal } from "@angular/core";

export type View = "cv" | "showcase";
export type ShowcaseLevel = "basic" | "medium" | "tech";

/** URL hash slug for each level: #presentation-basique, #presentation-moyen, #presentation-tech. */
export const LEVEL_SLUGS: Record<ShowcaseLevel, string> = {
    basic: "basique",
    medium: "moyen",
    tech: "tech",
};

const SHOWCASE_PREFIX = "presentation";

/**
 * Keeps the current view in the URL hash, so every view and level has a shareable link
 * that works on GitHub Pages and inside sandboxed previews (no path routing needed).
 */
@Injectable({ providedIn: "root" })
export class ViewStore {
    public readonly view = computed(() => this.$view());
    public readonly level = computed(() => this.$level());
    public readonly focusProject = computed(() => this.$focusProject());

    private readonly $view = signal<View>("cv");
    private readonly $level = signal<ShowcaseLevel>("basic");
    private readonly $focusProject = signal<string | null>(null);
    private returnSection: string | null = null;

    public constructor() {
        this.readHash();
        const onHashChange = (): void => this.readHash();
        window.addEventListener("hashchange", onHashChange);
        inject(DestroyRef).onDestroy(() => window.removeEventListener("hashchange", onHashChange));
    }

    public static showcaseHash(level: ShowcaseLevel): string {
        return `#${SHOWCASE_PREFIX}-${LEVEL_SLUGS[level]}`;
    }

    public openShowcase(level: ShowcaseLevel, projectId: string | null = null, returnSection: string | null = null): void {
        this.$focusProject.set(projectId);
        this.returnSection = returnSection;
        this.setHash(ViewStore.showcaseHash(level));
        this.readHash();
        if (!projectId) {
            window.scrollTo({ top: 0 });
        }
    }

    public setLevel(level: ShowcaseLevel): void {
        this.setHash(ViewStore.showcaseHash(level));
        this.$level.set(level);
    }

    /** Leaves the showcase, back to where the visitor came from in the CV. */
    public back(): void {
        this.openCv(this.returnSection);
        this.returnSection = null;
    }

    public openCv(section: string | null = null): void {
        this.setHash(section ? `#${section}` : "#top");
        this.readHash();
        if (!section) {
            window.scrollTo({ top: 0 });
        }
    }

    public clearFocus(): void {
        this.$focusProject.set(null);
    }

    private setHash(hash: string): void {
        if (location.hash !== hash) {
            try {
                history.replaceState(null, "", hash);
            } catch {
                location.hash = hash;
            }
        }
    }

    private readHash(): void {
        const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
        if (hash === SHOWCASE_PREFIX || hash.startsWith(`${SHOWCASE_PREFIX}-`)) {
            const slug = hash.slice(SHOWCASE_PREFIX.length + 1);
            const level = (Object.keys(LEVEL_SLUGS) as ShowcaseLevel[]).find((l) => LEVEL_SLUGS[l] === slug);
            this.$level.set(level ?? "basic");
            this.$view.set("showcase");
        } else {
            this.$view.set("cv");
        }
    }
}

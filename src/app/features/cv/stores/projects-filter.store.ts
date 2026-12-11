import { computed, inject, Injectable, signal } from "@angular/core";
import { CvStore } from "./cv.store";

const COLLAPSED_COUNT = 12;

@Injectable({ providedIn: "root" })
export class ProjectsFilterStore {
    public readonly selected = computed(() => this.$selected());
    public readonly hasFilter = computed(() => this.$selected().size > 0);
    public readonly expanded = computed(() => this.$expanded());
    /** Tech chips to show: the most used ones, plus any selected one, unless expanded. */
    public readonly visibleTechs = computed(() => {
        const all = this.cvStore.projectTechs();
        if (this.$expanded()) {
            return all;
        }
        const selected = this.$selected();
        return all.filter((t, i) => i < COLLAPSED_COUNT || selected.has(t.id));
    });
    public readonly hiddenCount = computed(() => this.cvStore.projectTechs().length - this.visibleTechs().length);

    /** Projects matching every selected tech. */
    public readonly projects = computed(() => {
        const selected = [...this.$selected()];
        return this.cvStore.projects().filter((p) => selected.every((tech) => p.tech.includes(tech)));
    });
    public readonly featured = computed(() => this.projects().find((p) => p.featured));
    public readonly others = computed(() => this.projects().filter((p) => !p.featured));

    private readonly cvStore = inject(CvStore);
    private readonly $selected = signal<ReadonlySet<string>>(new Set());
    private readonly $expanded = signal(false);

    public toggleExpanded(): void {
        this.$expanded.update((v) => !v);
    }

    public isSelected(tech: string): boolean {
        return this.$selected().has(tech);
    }

    public toggle(tech: string): void {
        this.$selected.update((current) => {
            const next = new Set(current);
            if (next.has(tech)) {
                next.delete(tech);
            } else {
                next.add(tech);
            }
            return next;
        });
    }

    public clear(): void {
        this.$selected.set(new Set());
    }
}

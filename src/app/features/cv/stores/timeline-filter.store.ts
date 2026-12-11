import { computed, inject, Injectable, signal } from "@angular/core";
import { TimelineKind } from "../models/cv.model";
import { CvStore } from "./cv.store";

export type TimelineFilter = TimelineKind | "all";

@Injectable({ providedIn: "root" })
export class TimelineFilterStore {
    public readonly filter = computed(() => this.$filter());
    public readonly entries = computed(() => {
        const filter = this.$filter();
        const all = this.cvStore.timeline();
        return filter === "all" ? all : all.filter((e) => e.kind === filter);
    });
    public readonly counts = computed(() => {
        const counts: Record<TimelineFilter, number> = { all: 0, work: 0, education: 0, side: 0, origin: 0 };
        for (const entry of this.cvStore.timeline()) {
            counts[entry.kind]++;
            counts.all++;
        }
        return counts;
    });

    private readonly cvStore = inject(CvStore);
    private readonly $filter = signal<TimelineFilter>("all");

    public select(filter: TimelineFilter): void {
        this.$filter.set(filter);
    }
}

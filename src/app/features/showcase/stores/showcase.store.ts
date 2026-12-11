import { computed, inject, Injectable, resource } from "@angular/core";
import { ViewStore } from "@core/navigation/view.store";
import { Project } from "@features/cv/models/cv.model";
import { CvStore } from "@features/cv/stores/cv.store";
import { firstValueFrom } from "rxjs";
import { ShowcaseEntry } from "../models/showcase.model";
import { ShowcaseService } from "../services/showcase.service";

export interface ShowcaseProject {
    project: Project;
    entry: ShowcaseEntry;
}

@Injectable({ providedIn: "root" })
export class ShowcaseStore {
    /** Loaded only once the showcase view is opened. */
    public readonly showcase = resource({
        params: () => this.viewStore.view() === "showcase" || undefined,
        loader: () => firstValueFrom(this.showcaseService.get()),
    });

    public readonly loading = computed(() => this.showcase.isLoading());
    public readonly level = computed(() => this.viewStore.level());
    public readonly intro = computed(() => (this.showcase.hasValue() ? this.showcase.value()?.intro : undefined));

    /** Showcase texts joined with the CV projects (name, links, tech, screenshots), in showcase order. */
    public readonly projects = computed<ShowcaseProject[]>(() => {
        const entries = this.showcase.hasValue() ? (this.showcase.value()?.projects ?? []) : [];
        const projects = new Map(this.cvStore.projects().map((p) => [p.id, p]));
        return entries.flatMap((entry) => {
            const project = projects.get(entry.id);
            return project ? [{ project, entry }] : [];
        });
    });

    /** Projects with a detailed write-up, then the small tools. */
    public readonly mainProjects = computed(() => this.projects().filter((p) => p.entry.features.length > 0 || p.entry.facts));
    public readonly smallProjects = computed(() => this.projects().filter((p) => p.entry.features.length === 0 && !p.entry.facts));

    private readonly viewStore = inject(ViewStore);
    private readonly cvStore = inject(CvStore);
    private readonly showcaseService = inject(ShowcaseService);
}

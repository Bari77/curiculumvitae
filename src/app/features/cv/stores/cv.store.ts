import { computed, inject, Injectable, resource } from "@angular/core";
import { DateUtils } from "@shared/utils/date.utils";
import { firstValueFrom } from "rxjs";
import { Cv, Project, Tech, TimelineEntry } from "../models/cv.model";
import { CvService } from "../services/cv.service";

const FALLBACK_TECH: Tech = { label: "", color: "#8b95a7" };

@Injectable({ providedIn: "root" })
export class CvStore {
    public readonly cv = resource({
        loader: () => firstValueFrom(this.cvService.get()),
    });

    public readonly loading = computed(() => this.cv.isLoading());
    public readonly error = computed(() => this.cv.error());
    public readonly data = computed<Cv | undefined>(() => (this.cv.hasValue() ? this.cv.value() : undefined));

    public readonly profile = computed(() => this.data()?.profile);
    public readonly contact = computed(() => this.data()?.contact);
    public readonly highlights = computed(() => this.data()?.highlights ?? []);
    public readonly skillGroups = computed(() => this.data()?.skillGroups ?? []);
    public readonly softSkills = computed(() => this.data()?.softSkills ?? []);
    public readonly practices = computed(() => this.data()?.practices);
    public readonly languages = computed(() => this.data()?.languages ?? []);
    public readonly interests = computed(() => this.data()?.interests ?? []);

    /** Newest first. */
    public readonly timeline = computed<TimelineEntry[]>(() =>
        [...(this.data()?.timeline ?? [])].sort((a, b) => b.start.localeCompare(a.start)),
    );

    public readonly projects = computed<Project[]>(() => this.data()?.projects ?? []);
    public readonly featuredProject = computed(() => this.projects().find((p) => p.featured));
    public readonly otherProjects = computed(() => this.projects().filter((p) => !p.featured));

    public readonly yearsCoding = computed(() => DateUtils.yearsSince(this.profile()?.codingSince ?? 0));
    public readonly yearsPro = computed(() => DateUtils.yearsSince(this.profile()?.proSince ?? 0));
    public readonly age = computed(() => {
        const birth = this.profile()?.birthDate;
        return birth ? DateUtils.age(birth) : 0;
    });

    /** Techs used by at least one project, most used first. */
    public readonly projectTechs = computed(() => {
        const counts = new Map<string, number>();
        for (const project of this.projects()) {
            for (const tech of project.tech) {
                counts.set(tech, (counts.get(tech) ?? 0) + 1);
            }
        }
        return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([id, count]) => ({ id, count }));
    });

    private readonly cvService = inject(CvService);

    public tech(id: string): Tech {
        return this.data()?.techs[id] ?? { ...FALLBACK_TECH, label: id };
    }
}

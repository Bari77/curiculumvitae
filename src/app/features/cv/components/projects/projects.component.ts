import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { TechBadgeComponent } from "@shared/components/tech-badge/tech-badge.component";
import { CvStore } from "../../stores/cv.store";
import { ProjectsFilterStore } from "../../stores/projects-filter.store";
import { ProjectCardComponent } from "../project-card/project-card.component";

@Component({
    selector: "app-projects",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TechBadgeComponent, ProjectCardComponent],
    templateUrl: "./projects.component.html",
    styleUrl: "./projects.component.scss",
})
export class ProjectsComponent {
    protected readonly cvStore = inject(CvStore);
    protected readonly filter = inject(ProjectsFilterStore);
    protected readonly locale = inject(LocaleStore);
}

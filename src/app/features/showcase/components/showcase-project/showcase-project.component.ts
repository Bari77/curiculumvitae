import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { ViewStore } from "@core/navigation/view.store";
import { CvStore } from "@features/cv/stores/cv.store";
import { AppShotComponent } from "@shared/components/app-shot/app-shot.component";
import { IconComponent } from "@shared/components/icon/icon.component";
import { TechBadgeComponent } from "@shared/components/tech-badge/tech-badge.component";
import { ShowcaseProject } from "../../stores/showcase.store";

@Component({
    selector: "app-showcase-project",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TechBadgeComponent, IconComponent, AppShotComponent],
    templateUrl: "./showcase-project.component.html",
    styleUrl: "./showcase-project.component.scss",
})
export class ShowcaseProjectComponent {
    public readonly item = input.required<ShowcaseProject>();

    protected readonly locale = inject(LocaleStore);
    protected readonly view = inject(ViewStore);
    protected readonly isTech = computed(() => this.view.level() === "tech");
    protected readonly color = computed(() => this.cvStore.tech(this.item().project.tech[0] ?? "").color);

    private readonly cvStore = inject(CvStore);

    protected linkLabel(kind: string): string {
        return this.locale.label(kind === "repo" ? "linkRepo" : kind === "docs" ? "linkDocs" : "linkDemo");
    }
}

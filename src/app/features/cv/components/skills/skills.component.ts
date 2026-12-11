import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { TechBadgeComponent } from "@shared/components/tech-badge/tech-badge.component";
import { CvStore } from "../../stores/cv.store";

@Component({
    selector: "app-skills",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TechBadgeComponent],
    templateUrl: "./skills.component.html",
    styleUrl: "./skills.component.scss",
})
export class SkillsComponent {
    protected readonly store = inject(CvStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly steps = [1, 2, 3, 4, 5];
}

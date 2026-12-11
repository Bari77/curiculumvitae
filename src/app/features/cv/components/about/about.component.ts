import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { CvStore } from "../../stores/cv.store";

@Component({
    selector: "app-about",
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./about.component.html",
    styleUrl: "./about.component.scss",
})
export class AboutComponent {
    protected readonly store = inject(CvStore);
    protected readonly locale = inject(LocaleStore);
}

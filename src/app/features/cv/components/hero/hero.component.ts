import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { CvPdfStore } from "@features/cv-pdf/stores/cv-pdf.store";
import { IconComponent } from "@shared/components/icon/icon.component";
import { CvStore } from "../../stores/cv.store";

@Component({
    selector: "app-hero",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IconComponent],
    templateUrl: "./hero.component.html",
    styleUrl: "./hero.component.scss",
})
export class HeroComponent {
    protected readonly store = inject(CvStore);
    protected readonly pdfStore = inject(CvPdfStore);
    protected readonly locale = inject(LocaleStore);
}

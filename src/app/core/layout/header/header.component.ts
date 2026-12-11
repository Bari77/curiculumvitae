import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { UiLabelKey } from "@core/i18n/ui-labels";
import { CvPdfStore } from "@features/cv-pdf/stores/cv-pdf.store";
import { CvStore } from "@features/cv/stores/cv.store";
import { IconComponent } from "@shared/components/icon/icon.component";

@Component({
    selector: "app-header",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IconComponent],
    templateUrl: "./header.component.html",
    styleUrl: "./header.component.scss",
})
export class HeaderComponent {
    protected readonly locale = inject(LocaleStore);
    protected readonly cvStore = inject(CvStore);
    protected readonly pdfStore = inject(CvPdfStore);

    protected readonly nav: { id: string; label: UiLabelKey }[] = [
        { id: "profil", label: "navAbout" },
        { id: "parcours", label: "navJourney" },
        { id: "competences", label: "navSkills" },
        { id: "projets", label: "navProjects" },
        { id: "contact", label: "navContact" },
    ];
}

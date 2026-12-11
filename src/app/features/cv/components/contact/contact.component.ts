import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { IconComponent } from "@shared/components/icon/icon.component";
import { CvStore } from "../../stores/cv.store";

@Component({
    selector: "app-contact",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IconComponent],
    templateUrl: "./contact.component.html",
    styleUrl: "./contact.component.scss",
})
export class ContactComponent {
    protected readonly store = inject(CvStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly copied = signal(false);

    protected async copy(text: string): Promise<void> {
        try {
            await navigator.clipboard.writeText(text);
            this.copied.set(true);
            setTimeout(() => this.copied.set(false), 1800);
        } catch {
            /* clipboard refused */
        }
    }
}

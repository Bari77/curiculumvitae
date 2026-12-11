import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { CvStore } from "@features/cv/stores/cv.store";

@Component({
    selector: "app-footer",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="wrap">
            @if (cvStore.profile(); as p) {
                <span>© {{ year }} {{ p.firstName }} {{ p.lastName }}</span>
            }
            <span>{{ locale.label("footer") }}</span>
        </div>
    `,
    styles: `
        :host {
            display: block;
            padding-block: 28px;
            border-top: 1px solid var(--line);
            color: var(--muted);
            font-size: 14px;
        }
        .wrap {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 8px 24px;
        }
    `,
})
export class FooterComponent {
    protected readonly locale = inject(LocaleStore);
    protected readonly cvStore = inject(CvStore);
    protected readonly year = new Date().getFullYear();
}

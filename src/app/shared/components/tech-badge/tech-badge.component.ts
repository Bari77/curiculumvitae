import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { CvStore } from "@features/cv/stores/cv.store";

@Component({
    selector: "app-tech-badge",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <span class="flag" [style.--c]="tech().color">
            @if (tech().icon) {
                <img [src]="'tech/' + tech().icon + '.svg'" alt="" width="16" height="16" />
            } @else {
                <span class="mono">{{ tech().label.charAt(0) }}</span>
            }
        </span>
        <span class="label">{{ tech().label }}</span>
        @if (count() !== null) {
            <span class="count">{{ count() }}</span>
        }
    `,
    styleUrl: "./tech-badge.component.scss",
    host: { "[class.active]": "active()", "[class.small]": "small()" },
})
export class TechBadgeComponent {
    public readonly id = input.required<string>();
    public readonly active = input(false);
    public readonly small = input(false);
    public readonly count = input<number | null>(null);

    protected readonly tech = computed(() => this.cvStore.tech(this.id()));

    private readonly cvStore = inject(CvStore);
}

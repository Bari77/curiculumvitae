import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { UiLabelKey } from "@core/i18n/ui-labels";
import { TechBadgeComponent } from "@shared/components/tech-badge/tech-badge.component";
import { DateUtils } from "@shared/utils/date.utils";
import { TimelineEntry, TimelineKind } from "../../models/cv.model";
import { TimelineFilter, TimelineFilterStore } from "../../stores/timeline-filter.store";

const KIND_LABELS: Record<TimelineKind, UiLabelKey> = {
    work: "kindWork",
    education: "kindEducation",
    side: "kindSide",
    origin: "kindOrigin",
};

@Component({
    selector: "app-timeline",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TechBadgeComponent],
    templateUrl: "./timeline.component.html",
    styleUrl: "./timeline.component.scss",
})
export class TimelineComponent {
    protected readonly store = inject(TimelineFilterStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly filters: { id: TimelineFilter; label: UiLabelKey }[] = [
        { id: "all", label: "filterAll" },
        { id: "work", label: "kindWork" },
        { id: "education", label: "kindEducation" },
        { id: "side", label: "kindSide" },
        { id: "origin", label: "kindOrigin" },
    ];

    protected kindLabel(kind: TimelineKind): string {
        return this.locale.label(KIND_LABELS[kind]);
    }

    protected start(entry: TimelineEntry): string {
        return DateUtils.formatPeriod(entry.start, this.locale.dateLocale());
    }

    protected end(entry: TimelineEntry): string | null {
        if (entry.end) {
            return DateUtils.formatPeriod(entry.end, this.locale.dateLocale());
        }
        return entry.kind === "work" ? this.locale.label("today") : null;
    }
}

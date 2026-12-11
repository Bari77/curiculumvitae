import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, viewChild } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { ViewStore } from "@core/navigation/view.store";
import { UiLabelKey } from "@core/i18n/ui-labels";
import { AppShotComponent } from "@shared/components/app-shot/app-shot.component";
import { IconComponent } from "@shared/components/icon/icon.component";
import { TechBadgeComponent } from "@shared/components/tech-badge/tech-badge.component";
import { LinkKind, Project, ProjectLink } from "../../models/cv.model";
import { CvStore } from "../../stores/cv.store";
import { ProjectsFilterStore } from "../../stores/projects-filter.store";

const LINK_META: Record<LinkKind, { icon: string; label: UiLabelKey }> = {
    demo: { icon: "external", label: "linkDemo" },
    repo: { icon: "github", label: "linkRepo" },
    docs: { icon: "book", label: "linkDocs" },
};

@Component({
    selector: "app-project-card",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TechBadgeComponent, IconComponent, AppShotComponent],
    templateUrl: "./project-card.component.html",
    styleUrl: "./project-card.component.scss",
    host: { "[class.featured]": "project().featured", class: "card" },
})
export class ProjectCardComponent {
    public readonly project = input.required<Project>();

    protected readonly locale = inject(LocaleStore);
    protected readonly isPhone = computed(() => this.project().screenshotFormat === "phone");
    protected readonly focus = computed(() => this.project().shotFocus ?? "50% 50%");
    protected readonly zoom = computed(() => this.project().shotZoom ?? 1);
    protected readonly filter = inject(ProjectsFilterStore);
    protected readonly view = inject(ViewStore);
    protected readonly showcaseHref = ViewStore.showcaseHash("tech");
    protected readonly placeholderColor = computed(() => this.cvStore.tech(this.project().tech[0] ?? "").color);
    protected readonly initials = computed(() => {
        const name = this.project().name;
        if (name === name.toUpperCase()) {
            return name.slice(0, 3);
        }
        return name.replace(/[^A-Za-z ]/g, "")
            .split(/(?=[A-Z])| /)
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join("");
    });

    private readonly cvStore = inject(CvStore);
    private readonly gallery = viewChild<ElementRef<HTMLElement>>("gallery");

    protected linkIcon(link: ProjectLink): string {
        return LINK_META[link.kind].icon;
    }

    protected linkLabel(link: ProjectLink): string {
        return link.label ? this.locale.t(link.label) : this.locale.label(LINK_META[link.kind].label);
    }

    protected learnMore(event: Event): void {
        event.preventDefault();
        this.view.openShowcase("tech", this.project().id, "projets");
    }

    protected slide(direction: 1 | -1): void {
        const el = this.gallery()?.nativeElement;
        if (el) {
            el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
        }
    }

    protected onKey(event: KeyboardEvent): void {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            this.slide(event.key === "ArrowRight" ? 1 : -1);
        }
    }
}

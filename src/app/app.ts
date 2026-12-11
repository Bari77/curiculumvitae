import { afterRenderEffect, ChangeDetectionStrategy, Component, effect, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { ViewStore } from "@core/navigation/view.store";
import { ShowcasePageComponent } from "@features/showcase/components/showcase-page/showcase-page.component";
import { FooterComponent } from "@core/layout/footer/footer.component";
import { HeaderComponent } from "@core/layout/header/header.component";
import { AboutComponent } from "@features/cv/components/about/about.component";
import { ContactComponent } from "@features/cv/components/contact/contact.component";
import { HeroComponent } from "@features/cv/components/hero/hero.component";
import { ProjectsComponent } from "@features/cv/components/projects/projects.component";
import { SkillsComponent } from "@features/cv/components/skills/skills.component";
import { TimelineComponent } from "@features/cv/components/timeline/timeline.component";
import { CvStore } from "@features/cv/stores/cv.store";

@Component({
    selector: "app-root",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [HeaderComponent, FooterComponent, HeroComponent, AboutComponent, TimelineComponent, SkillsComponent, ProjectsComponent, ContactComponent, ShowcasePageComponent],
    templateUrl: "./app.html",
    styleUrl: "./app.scss",
})
export class App {
    protected readonly store = inject(CvStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly view = inject(ViewStore);

    public constructor() {
        effect(() => {
            const p = this.store.profile();
            if (p) {
                const suffix = this.view.view() === "showcase" ? this.locale.label("navProjects") : this.locale.t(p.title);
                document.title = `${p.firstName} ${p.lastName} · ${suffix}`;
            }
        });

        // Coming back to the CV (or landing on a #section link): scroll to that section once rendered.
        afterRenderEffect(() => {
            if (this.view.view() !== "cv" || !this.store.data()) {
                return;
            }
            const id = decodeURIComponent(location.hash.slice(1));
            if (id && id !== "top") {
                document.getElementById(id)?.scrollIntoView({ block: "start" });
            }
        });
    }
}

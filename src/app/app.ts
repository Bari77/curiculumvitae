import { ChangeDetectionStrategy, Component, effect, inject } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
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
    imports: [HeaderComponent, FooterComponent, HeroComponent, AboutComponent, TimelineComponent, SkillsComponent, ProjectsComponent, ContactComponent],
    templateUrl: "./app.html",
    styleUrl: "./app.scss",
})
export class App {
    protected readonly store = inject(CvStore);
    protected readonly locale = inject(LocaleStore);

    public constructor() {
        effect(() => {
            const p = this.store.profile();
            if (p) {
                document.title = `${p.firstName} ${p.lastName} · ${this.locale.t(p.title)}`;
            }
        });
    }
}

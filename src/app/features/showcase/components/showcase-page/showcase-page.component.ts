import { afterRenderEffect, ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { ViewStore } from "@core/navigation/view.store";
import { AppShotComponent } from "@shared/components/app-shot/app-shot.component";
import { IconComponent } from "@shared/components/icon/icon.component";
import { ShowcaseStore } from "../../stores/showcase.store";
import { LevelSwitchComponent } from "../level-switch/level-switch.component";
import { ShowcaseProjectComponent } from "../showcase-project/showcase-project.component";

@Component({
    selector: "app-showcase-page",
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [LevelSwitchComponent, ShowcaseProjectComponent, IconComponent, AppShotComponent],
    templateUrl: "./showcase-page.component.html",
    styleUrl: "./showcase-page.component.scss",
})
export class ShowcasePageComponent {
    protected readonly store = inject(ShowcaseStore);
    protected readonly view = inject(ViewStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly copied = signal(false);

    public constructor() {
        // Scroll to the project the visitor came from, once its section is rendered.
        afterRenderEffect(() => {
            const id = this.view.focusProject();
            if (id && this.store.projects().length) {
                document.getElementById(`p-${id}`)?.scrollIntoView({ block: "start" });
                this.view.clearFocus();
            }
        });
    }

    protected scrollTo(id: string): void {
        document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    protected async copyLink(): Promise<void> {
        const url = location.href.split("#")[0] + ViewStore.showcaseHash(this.view.level());
        try {
            await navigator.clipboard.writeText(url);
            this.copied.set(true);
            setTimeout(() => this.copied.set(false), 1800);
        } catch {
            /* clipboard refused */
        }
    }
}

import { ChangeDetectionStrategy, Component, inject, input } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { UiLabelKey } from "@core/i18n/ui-labels";
import { ShowcaseLevel, ViewStore } from "@core/navigation/view.store";

@Component({
    selector: "app-level-switch",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="switch" role="radiogroup" [attr.aria-label]="locale.label('levelLabel')">
            @for (l of levels; track l.id) {
                <button type="button" role="radio" [class.on]="view.level() === l.id" [attr.aria-checked]="view.level() === l.id" (click)="view.setLevel(l.id)">
                    <strong>{{ locale.label(l.label) }}</strong>
                    @if (withHints()) {
                        <span>{{ locale.label(l.hint) }}</span>
                    }
                </button>
            }
        </div>
    `,
    styles: `
        .switch {
            display: flex;
            gap: 4px;
            padding: 4px;
            border-radius: 14px;
            background: var(--surface);
            border: 1px solid var(--line);
        }
        button {
            flex: 1;
            display: grid;
            align-content: center;
            gap: 2px;
            min-height: 44px;
            padding: 6px 14px;
            border: 0;
            border-radius: 10px;
            background: none;
            color: var(--muted);
            text-align: center;
            cursor: pointer;
        }
        strong {
            font: 700 14.5px var(--font-title);
        }
        span {
            font-size: 12.5px;
            line-height: 1.3;
        }
        button.on {
            background: var(--accent);
            color: var(--accent-ink);
        }
        button:not(.on):hover {
            color: var(--ink);
            background: var(--surface-2);
        }
    `,
})
export class LevelSwitchComponent {
    public readonly withHints = input(false);

    protected readonly view = inject(ViewStore);
    protected readonly locale = inject(LocaleStore);
    protected readonly levels: { id: ShowcaseLevel; label: UiLabelKey; hint: UiLabelKey }[] = [
        { id: "basic", label: "levelBasic", hint: "levelBasicHint" },
        { id: "medium", label: "levelMedium", hint: "levelMediumHint" },
        { id: "tech", label: "levelTech", hint: "levelTechHint" },
    ];
}

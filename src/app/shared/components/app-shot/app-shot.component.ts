import { ChangeDetectionStrategy, Component, ElementRef, inject, input, viewChild } from "@angular/core";
import { LocaleStore } from "../../../core/i18n/locale.store";

export type ShotFormat = "window" | "phone";

/**
 * A screenshot presented as an object: a window frame (desktop) or a phone (mobile),
 * with feathered edges, a hover zoom on the focus area, and a full-screen viewer on click.
 */
@Component({
    selector: "app-shot",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (format() === "phone") {
            <button type="button" class="phone" (click)="open()" [attr.aria-label]="locale.label('enlarge') + ' ' + alt()">
                <img [src]="src()" [alt]="alt()" loading="lazy" />
            </button>
        } @else {
            <button type="button" class="window" (click)="open()" [attr.aria-label]="locale.label('enlarge') + ' ' + alt()" [style.--focus]="focus()" [style.--zoom]="zoom()">
                <span class="bar" aria-hidden="true">
                    <i></i><i></i><i></i>
                    <em>{{ alt() }}</em>
                </span>
                <span class="view">
                    <img [src]="src()" [alt]="alt()" loading="lazy" />
                    <span class="hint" aria-hidden="true">+ {{ locale.label("enlarge") }}</span>
                </span>
            </button>
        }
        <dialog #dlg class="lightbox" (click)="onBackdrop($event)">
            <div class="box">
                <img [src]="src()" [alt]="alt()" />
                <button type="button" class="close" (click)="close()" [attr.aria-label]="locale.label('close')">×</button>
            </div>
        </dialog>
    `,
    styles: `
        :host {
            display: block;
            min-width: 0;
        }

        button {
            display: block;
            padding: 0;
            border: 0;
            background: none;
            color: inherit;
            cursor: zoom-in;
            font: inherit;
        }

        /* Desktop: a window frame with a title bar. */
        .window {
            width: 100%;
            border-radius: 14px;
            overflow: hidden;
            background: #121823;
            box-shadow:
                0 0 0 1px color-mix(in srgb, var(--ink) 8%, transparent),
                0 36px 70px -30px color-mix(in srgb, var(--accent) 55%, transparent),
                0 12px 24px -12px #000;
            transition:
                transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1),
                box-shadow 0.5s;
        }

        .window:hover {
            transform: translateY(-3px);
        }

        .bar {
            display: flex;
            align-items: center;
            gap: 7px;
            height: 32px;
            padding: 0 14px;
            background: linear-gradient(#1e2636, #171e2b);
            border-bottom: 1px solid #263044;

            i {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #3a4356;
            }

            i:nth-child(1) {
                background: #ff5f57;
            }

            i:nth-child(2) {
                background: #febc2e;
            }

            i:nth-child(3) {
                background: #28c840;
            }

            em {
                margin-left: 10px;
                overflow: hidden;
                color: var(--muted);
                font-size: 12px;
                font-style: normal;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
        }

        .view {
            position: relative;
            display: block;
            aspect-ratio: 1.86;
            overflow: hidden;
            background: var(--surface-2);

            /* Feather the edges into the card background. */
            &::after {
                content: "";
                position: absolute;
                inset: 0;
                pointer-events: none;
                box-shadow: inset 0 0 60px 26px var(--surface-2);
            }
        }

        .view img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: var(--focus, 50% 50%);
            transform: scale(var(--zoom, 1));
            transform-origin: var(--focus, 50% 50%);
            transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .window:hover .view img {
            transform: scale(calc(var(--zoom, 1) * 1.06));
        }

        .hint {
            position: absolute;
            right: 12px;
            bottom: 12px;
            z-index: 1;
            padding: 5px 11px;
            border-radius: 999px;
            background: color-mix(in srgb, #05070b 75%, transparent);
            color: #e8ebf1;
            font-size: 12.5px;
            font-weight: 600;
            opacity: 0;
            transform: translateY(4px);
            transition:
                opacity 0.3s,
                transform 0.3s;
        }

        .window:hover .hint,
        .window:focus-visible .hint {
            opacity: 1;
            transform: none;
        }

        /* Mobile: a phone bezel, tilted slightly on hover. */
        .phone {
            display: block;
            margin-inline: auto;
            padding: 9px;
            border-radius: 40px;
            background: #05070b;
            border: 1px solid #262e3d;
            box-shadow:
                inset 0 0 0 2px #151b27,
                0 40px 80px -30px color-mix(in srgb, var(--accent) 60%, transparent);
            position: relative;
            transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .phone::before {
            content: "";
            position: absolute;
            top: 16px;
            left: 50%;
            z-index: 1;
            width: 64px;
            height: 6px;
            border-radius: 6px;
            background: #1b2231;
            transform: translateX(-50%);
        }

        .phone:hover {
            transform: translateY(-4px) rotate(-1deg);
        }

        .phone img {
            display: block;
            width: auto;
            max-width: 100%;
            height: 470px;
            aspect-ratio: 9 / 20;
            object-fit: cover;
            border-radius: 31px;
        }

        /* Full-screen viewer. */
        .lightbox {
            width: auto;
            max-width: 96vw;
            max-height: 94vh;
            padding: 0;
            border: 0;
            background: transparent;
            overflow: visible;
        }

        .lightbox::backdrop {
            background: rgba(4, 6, 10, 0.88);
            backdrop-filter: blur(6px);
        }

        .box {
            position: relative;
        }

        .lightbox img {
            display: block;
            max-width: 96vw;
            max-height: 90vh;
            width: auto;
            height: auto;
            border-radius: 14px;
            box-shadow: 0 40px 90px -20px #000;
            cursor: zoom-out;
        }

        .close {
            position: absolute;
            top: -14px;
            right: -14px;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid #2a3344;
            background: #141922;
            color: #e8ebf1;
            font-size: 24px;
            line-height: 1;
            cursor: pointer;
        }

        @media (max-width: 560px) {
            .phone img {
                height: 420px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .window,
            .phone,
            .view img,
            .hint {
                transition: none;
            }
        }
    `,
})
export class AppShotComponent {
    protected readonly locale = inject(LocaleStore);
    public readonly src = input.required<string>();
    public readonly alt = input.required<string>();
    public readonly format = input<ShotFormat>("window");
    /** Where the zoom centres, e.g. "62% 18%": the interesting area of the capture. */
    public readonly focus = input("50% 50%");
    public readonly zoom = input(1);

    private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>("dlg");

    protected open(): void {
        this.dialog().nativeElement.showModal();
    }

    protected close(): void {
        this.dialog().nativeElement.close();
    }

    protected onBackdrop(event: MouseEvent): void {
        if (event.target === this.dialog().nativeElement) {
            this.close();
        }
    }
}

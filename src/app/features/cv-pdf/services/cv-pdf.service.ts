import { Injectable } from "@angular/core";
import { Lang } from "@core/i18n/localized.model";
import { UI_LABELS } from "@core/i18n/ui-labels";
import { Cv, TimelineEntry } from "@features/cv/models/cv.model";
import { DateUtils } from "@shared/utils/date.utils";
import type { Content, ContentText, TDocumentDefinitions } from "pdfmake/interfaces";

const INK = "#1b2230";
const MUTED = "#5b6577";
const ACCENT = "#2f6fec";
const SIDEBAR_BG = "#eef1f6";
const SIDEBAR_W = 190;

interface PdfMakeStatic {
    vfs: Record<string, string>;
    createPdf(doc: TDocumentDefinitions): { download(name: string): void; getBlob(cb: (b: Blob) => void): void };
}

/** Builds the PDF résumé from the same data as the website. */
@Injectable({ providedIn: "root" })
export class CvPdfService {
    public async download(cv: Cv, lang: Lang, photo: string | null): Promise<void> {
        const pdfMake = await this.loadPdfMake();
        const doc = this.build(cv, lang, photo);
        const name = `CV-${cv.profile.firstName}-${cv.profile.lastName}-${lang.toUpperCase()}.pdf`;
        pdfMake.createPdf(doc).download(name);
    }

    private async loadPdfMake(): Promise<PdfMakeStatic> {
        const [core, fonts] = await Promise.all([import("pdfmake/build/pdfmake"), import("pdfmake/build/vfs_fonts")]);
        const pdfMake = ((core as unknown as { default?: PdfMakeStatic }).default ?? core) as unknown as PdfMakeStatic;
        const vfsModule = (fonts as unknown as { default?: unknown }).default ?? fonts;
        const vfs = (vfsModule as { pdfMake?: { vfs: Record<string, string> } }).pdfMake?.vfs ?? (vfsModule as Record<string, string>);
        pdfMake.vfs = vfs;
        return pdfMake;
    }

    private build(cv: Cv, lang: Lang, photo: string | null): TDocumentDefinitions {
        const t = <T>(v: { fr: T; en: T } | T): T =>
            v && typeof v === "object" && "fr" in (v as object) ? (v as { fr: T; en: T })[lang] : (v as T);
        const l = (key: keyof typeof UI_LABELS): string => {
            const v = UI_LABELS[key][lang];
            return Array.isArray(v) ? v.join(" ") : v;
        };
        const locale = lang === "fr" ? "fr-FR" : "en-GB";
        const period = (e: TimelineEntry): string => {
            const start = DateUtils.formatPeriod(e.start, locale);
            if (!e.end) {
                return e.kind === "work" ? `${start} – ${l("today")}` : start;
            }
            return `${start} – ${DateUtils.formatPeriod(e.end, locale)}`;
        };
        const { profile, contact } = cv;
        const timeline = [...cv.timeline].sort((a, b) => b.start.localeCompare(a.start));
        const techs = (ids: string[]): string => ids.map((id) => cv.techs[id]?.label ?? id).join(" · ");

        const sideTitle = (text: string): ContentText => ({
            text: text.toUpperCase(),
            fontSize: 8.5,
            bold: true,
            color: ACCENT,
            characterSpacing: 0.8,
            margin: [0, 14, 0, 6],
        });
        const mainTitle = (text: string): Content => ({
            stack: [
                { text, fontSize: 13, bold: true, color: INK },
                { canvas: [{ type: "line", x1: 0, y1: 3, x2: 340, y2: 3, lineWidth: 1.2, lineColor: ACCENT }] },
            ],
            margin: [0, 14, 0, 6],
        });
        const levelBar = (level: number): Content =>
            ({
                width: 60,
                stack: [
                    {
                        canvas: [
                            { type: "rect", x: 0, y: 2, w: 60, h: 4, r: 2, color: "#d5dbe5" },
                            { type: "rect", x: 0, y: 2, w: level * 12, h: 4, r: 2, color: ACCENT },
                        ],
                    },
                ],
            }) as Content;

        const sidebar: Content[] = [
            ...(photo ? [{ image: photo, width: 92, height: 92, alignment: "center" as const, margin: [0, 0, 0, 12] as [number, number, number, number] }] : []),
            { text: `${profile.firstName} ${profile.lastName.toUpperCase()}`, fontSize: 15, bold: true, color: INK, alignment: "center" },
            { text: t(profile.title), fontSize: 10, color: ACCENT, alignment: "center", margin: [0, 3, 0, 0] },
            sideTitle(l("pdfContact")),
            { text: contact.email, fontSize: 8.5, color: INK, link: `mailto:${contact.email}` },
            { text: "linkedin.com/in/alexandre-c-ab7805116", fontSize: 8.5, color: INK, link: contact.linkedin, margin: [0, 3, 0, 0] },
            { text: contact.github.replace("https://", ""), fontSize: 8.5, color: INK, link: contact.github, margin: [0, 3, 0, 0] },
            { text: t(profile.location), fontSize: 8.5, color: MUTED, margin: [0, 3, 0, 0] },
            { text: `${DateUtils.age(profile.birthDate)} ${l("pdfYearsOld")}`, fontSize: 8.5, color: MUTED, margin: [0, 3, 0, 0] },
            sideTitle(l("pdfSkills")),
            ...cv.skillGroups.map(
                (g): Content => ({
                    stack: [
                        { text: t(g.title), fontSize: 8.5, bold: true, color: INK, margin: [0, 2, 0, 3] },
                        ...g.skills.map(
                            (s): Content => ({
                                columns: [{ text: cv.techs[s.tech]?.label ?? s.tech, fontSize: 8.5, color: INK, width: "*" }, levelBar(s.level)],
                                margin: [0, 0, 0, 2.5],
                            }),
                        ),
                    ],
                    margin: [0, 0, 0, 5],
                }),
            ),
            sideTitle(l("languagesTitle")),
            ...cv.languages.map((x): Content => ({
                text: [{ text: `${t(x.name)} `, bold: true }, { text: t(x.level), color: MUTED }],
                fontSize: 8.5,
                color: INK,
                margin: [0, 0, 0, 3],
            })),
            sideTitle(l("pdfStrengths")),
            { ul: cv.softSkills.map((s) => t(s.title)), fontSize: 8.5, color: INK, markerColor: ACCENT },
            sideTitle(l("interestsTitle")),
            { ul: cv.interests.map((s) => t(s.title)), fontSize: 8.5, color: INK, markerColor: ACCENT },
        ];

        const entry = (e: TimelineEntry): Content => ({
            stack: [
                {
                    columns: [
                        { text: t(e.title), bold: true, fontSize: 10, color: INK, width: "*" },
                        { text: period(e), fontSize: 8.5, color: MUTED, width: "auto", alignment: "right" },
                    ],
                },
                { text: t(e.org), fontSize: 9, color: ACCENT, margin: [0, 1, 0, 2] },
                { text: t(e.summary), fontSize: 9, color: INK },
                ...(e.bullets ? [{ ul: t(e.bullets), fontSize: 8.8, color: INK, markerColor: ACCENT, margin: [0, 2, 0, 0] } as Content] : []),
            ],
            margin: [0, 0, 0, 8],
            unbreakable: true,
        });

        const featured = cv.projects.find((p) => p.featured);
        const others = cv.projects.filter((p) => !p.featured);
        const projectLine = (p: Cv["projects"][number]): Content => ({
            stack: [
                { text: [{ text: p.name, bold: true }, { text: `  ${t(p.tagline)}`, color: INK }], fontSize: 9 },
                { text: techs(p.tech), fontSize: 7.8, color: MUTED, margin: [0, 1, 0, 0] },
            ],
            margin: [0, 0, 0, 5],
            unbreakable: true,
        });

        const main: Content[] = [
            mainTitle(l("pdfProfile")),
            { text: t(profile.pitch), fontSize: 9.5, color: INK, lineHeight: 1.25 },
            mainTitle(l("pdfExperience")),
            ...timeline.filter((e) => e.kind === "work").map(entry),
            mainTitle(l("pdfEducation")),
            ...timeline.filter((e) => e.kind === "education").map(entry),
            mainTitle(l("pdfProjects")),
            ...(featured
                ? [
                      {
                          stack: [
                              { text: [{ text: featured.name, bold: true }, { text: `  ${t(featured.tagline)}` }], fontSize: 9.5, color: INK },
                              { ul: (t(featured.highlights ?? { fr: [], en: [] }) as string[]).slice(0, 4), fontSize: 8.5, color: INK, markerColor: ACCENT, margin: [0, 2, 0, 1] },
                              { text: techs(featured.tech), fontSize: 7.8, color: MUTED },
                          ],
                          margin: [0, 0, 0, 6],
                      } as Content,
                  ]
                : []),
            ...others.map(projectLine),
        ];

        return {
            pageSize: "A4",
            pageMargins: [0, 28, 0, 28],
            info: { title: `CV ${profile.firstName} ${profile.lastName}`, author: `${profile.firstName} ${profile.lastName}` },
            defaultStyle: { font: "Roboto", lineHeight: 1.15 },
            background: (_page: number, size: { width: number; height: number }) => ({
                canvas: [{ type: "rect", x: 0, y: 0, w: SIDEBAR_W, h: size.height, color: SIDEBAR_BG }],
            }),
            content: [
                {
                    columns: [
                        { width: SIDEBAR_W, stack: sidebar, margin: [18, 0, 18, 0] },
                        { width: "*", stack: main, margin: [22, -14, 30, 0] },
                    ],
                    columnGap: 0,
                },
            ],
        };
    }
}

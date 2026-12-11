import { Localized, MaybeLocalized } from "@core/i18n/localized.model";

export type TimelineKind = "work" | "education" | "side" | "origin";
export type LinkKind = "demo" | "repo" | "docs";

export interface Profile {
    firstName: string;
    lastName: string;
    handle: string;
    birthDate: string;
    codingSince: number;
    proSince: number;
    photo: string;
    title: Localized;
    company: string;
    location: Localized;
    status: Localized;
    pitch: Localized;
    about: Localized<string[]>;
}

export interface Contact {
    email: string;
    linkedin: string;
    github: string;
}

export interface Highlight {
    value: string;
    label: Localized;
}

export interface TimelineEntry {
    id: string;
    kind: TimelineKind;
    start: string;
    end?: string;
    approx?: boolean;
    org: MaybeLocalized;
    title: Localized;
    summary: Localized;
    bullets?: Localized<string[]>;
    tech: string[];
}

export interface Skill {
    tech: string;
    level: number;
    since: number;
}

export interface SkillGroup {
    id: string;
    title: Localized;
    skills: Skill[];
}

export interface TitledDetail {
    title: Localized;
    detail: Localized;
}

export interface ProjectLink {
    kind: LinkKind;
    url: string;
    label?: Localized;
}

export interface Project {
    id: string;
    name: string;
    featured: boolean;
    year: string;
    tagline: Localized;
    description: Localized;
    highlights?: Localized<string[]>;
    tech: string[];
    links: ProjectLink[];
    screenshots: string[];
    /** "phone": portrait mobile captures, shown at their natural ratio. Default: landscape 16:10. */
    screenshotFormat?: "landscape" | "phone";
    /** Zoom centre on the first capture, e.g. "62% 18%", and zoom factor. */
    shotFocus?: string;
    shotZoom?: number;
    architecture?: ArchitectureLayer[];
}

export interface ArchitectureLayer {
    layer: Localized;
    items: Localized[];
}

export interface SpokenLanguage {
    name: Localized;
    level: Localized;
    score: number;
}

export interface Tech {
    label: string;
    icon?: string;
    color: string;
}

export interface Cv {
    profile: Profile;
    contact: Contact;
    highlights: Highlight[];
    timeline: TimelineEntry[];
    skillGroups: SkillGroup[];
    practices: Localized<string[]>;
    softSkills: TitledDetail[];
    projects: Project[];
    languages: SpokenLanguage[];
    interests: TitledDetail[];
    techs: Record<string, Tech>;
}

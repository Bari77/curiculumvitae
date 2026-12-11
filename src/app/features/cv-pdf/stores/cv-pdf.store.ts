import { computed, inject, Injectable, signal } from "@angular/core";
import { LocaleStore } from "@core/i18n/locale.store";
import { CvService } from "@features/cv/services/cv.service";
import { CvStore } from "@features/cv/stores/cv.store";
import { CvPdfService } from "../services/cv-pdf.service";

@Injectable({ providedIn: "root" })
export class CvPdfStore {
    public readonly generating = computed(() => this.$generating());
    public readonly failed = computed(() => this.$failed());

    private readonly $generating = signal(false);
    private readonly $failed = signal(false);
    private readonly pdfService = inject(CvPdfService);
    private readonly cvService = inject(CvService);
    private readonly cvStore = inject(CvStore);
    private readonly locale = inject(LocaleStore);

    public async download(): Promise<void> {
        const cv = this.cvStore.data();
        if (!cv || this.$generating()) {
            return;
        }
        this.$generating.set(true);
        this.$failed.set(false);
        try {
            const photo = await this.cvService.getAsDataUrl(cv.profile.photo);
            await this.pdfService.download(cv, this.locale.lang(), photo);
        } catch (error) {
            console.error("PDF generation failed", error);
            this.$failed.set(true);
        } finally {
            this.$generating.set(false);
        }
    }
}

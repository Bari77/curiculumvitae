import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Cv } from "../models/cv.model";

/** Data access only: reads the single source of truth for both the site and the PDF. */
@Injectable({ providedIn: "root" })
export class CvService {
    private readonly http = inject(HttpClient);

    public get(): Observable<Cv> {
        return this.http.get<Cv>("data/cv.json");
    }

    public getAsDataUrl(path: string): Promise<string | null> {
        return fetch(path)
            .then((res) => (res.ok ? res.blob() : Promise.reject()))
            .then(
                (blob) =>
                    new Promise<string>((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve(reader.result as string);
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                    }),
            )
            .catch(() => null);
    }
}

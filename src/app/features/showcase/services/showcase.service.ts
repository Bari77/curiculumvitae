import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Showcase } from "../models/showcase.model";

@Injectable({ providedIn: "root" })
export class ShowcaseService {
    private readonly http = inject(HttpClient);

    public get(): Observable<Showcase> {
        return this.http.get<Showcase>("data/showcase.json");
    }
}

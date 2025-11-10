// storage.service.ts

import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class StorageService {
    private localStorageSubject = new Subject<string>();

    localStorageChanges$ = this.localStorageSubject.asObservable();

    notifyLocalStorageChange(change: any) {
        this.localStorageSubject.next(change);
    }
}
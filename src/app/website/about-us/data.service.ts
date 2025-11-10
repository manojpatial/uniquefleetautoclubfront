import { Observable, BehaviorSubject } from 'rxjs'
import { HttpClient } from '@angular/common/http'
import { apis } from './../../../environments/environment'
import { Injectable } from '@angular/core'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}/public`
    constructor(public http: HttpClient) {
    }

    getData(params: any): Observable<any> {
        const url = `${apis.baseUrl}/public/about-us/detail`
        return this.http.get<any>(url, { params })
    }
}

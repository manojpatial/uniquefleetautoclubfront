import { Observable, BehaviorSubject } from 'rxjs'
import { HttpClient } from '@angular/common/http'
import { apis } from './../../../environments/environment'
import { Injectable } from '@angular/core'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}`
    private data = new BehaviorSubject<Array<any>>([{ fetching: true }])
    data$ = this.data.asObservable()

    constructor(public http: HttpClient) {
    }

    getNews(params:any): Observable<any> {
        const url = `${apis.baseUrl}/public/news/list`
        return this.http.get<any>(url,{params})
    }
    getContent(params: any): Observable<any> {
        const url = `${apis.baseUrl}/public/page/list`

        return this.http.get<any>(url, { params })
    }
}
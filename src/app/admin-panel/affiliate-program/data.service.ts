import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { apis } from '../../../environments/environment'
import { Resp } from 'src/app/interfaces/response'

@Injectable()
export class DataService {
    // private baseUrl = `${apis.baseUrl}`
    // activeMenu = 'dashboard'
    private baseUrl = `${apis.baseUrl}/admin`

    constructor(public http: HttpClient) {
        // content here
    }

    getContent(params): Observable<any> {
        const url = `${apis.baseUrl}/admin/page/list`
        return this.http.get<any>(url, {params})
    }

    saveContent(data: any): Observable<any> {
        const url = `${this.baseUrl}/page/add`
        return this.http.post<any>(url, data)
    }
    updateContent(data: any): Observable<any> {
        const url = `${this.baseUrl}/page/update`
        return this.http.post<any>(url, data)
    }
}

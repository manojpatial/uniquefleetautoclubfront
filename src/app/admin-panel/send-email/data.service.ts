import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { apis } from '../../../environments/environment'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}/admin`

    constructor(public http: HttpClient) {
        // code here
    }

    send(params: any): Observable<any> {
        const url = `${this.baseUrl}/send-mail/send`
        return this.http.post<any>(url, params)
    }

    getUsersList(): Observable<any> {
        const url = `${this.baseUrl}/users/list`
        return this.http.get<any>(url)
    }

}

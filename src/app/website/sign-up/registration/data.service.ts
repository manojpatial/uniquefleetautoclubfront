import { HttpClient } from '@angular/common/http'
import { apis } from 'src/environments/environment'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'

@Injectable()
export class DataService {
    baseUrl = apis.baseUrl

    constructor(private http: HttpClient) {
        // code here
    }

    registration(data: any): Observable<any> {
        const url = `${this.baseUrl}/public/member-register`
        return this.http.post(url, data)
    }
    teamList(): Observable<any> {
        const url = `${this.baseUrl}/public/team/list`
        return this.http.get(url)
    }
    getStateList(params?: any): Observable<any> {
        const url = `${apis.baseUrl}/public/state/list`;
        return this.http.get<any>(url, {params});
    }
}

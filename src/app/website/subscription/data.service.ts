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

    getPlans(): Observable<any> {
        const url = `${apis.baseUrl}/public/plan/list`
        return this.http.get<any>(url)
    }
    getDetail(params : {id : number}): Observable<any> {
        const url = `${apis.baseUrl}/public/plan/detail`
        return this.http.get<any>(url, {params})
    }
    subscribe(params : {planId : number}): Observable<any> {
        const url = `${apis.baseUrl}/member/subscription/proceed`
        return this.http.post<any>(url, params)
    }
    downloadLogo(id?: number, time?: any) {
        id = id ? id : -1
        return `${apis.baseUrl}/public/service-station/download/logo/${id}`
      }
    
    getUser(params: any): Observable<any> {
        const url = `${this.baseUrl}/member/get-user/user`;
        return this.http.post<any>(url, params);
    }
}

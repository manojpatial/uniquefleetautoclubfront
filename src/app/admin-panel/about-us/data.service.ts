import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { apis } from '../../../environments/environment'
import { Resp } from 'src/app/interfaces/response'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}/admin`

    constructor(public http: HttpClient) {
    }

    getDetail(params:any): Observable<any> {
        const url = `${this.baseUrl}/about-us/detail`;
        return this.http.get<any>(url,params);
      }
    
      add(params: any): Observable<any> {
        const url = `${this.baseUrl}/about-us/add`;
        return this.http.post<any>(url, params);
      }
    
      update(params: any): Observable<any> {
        const url = `${this.baseUrl}/about-us/update`;
        return this.http.post<any>(url, params);
      }
}

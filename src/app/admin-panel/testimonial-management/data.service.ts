import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'
import { apis } from 'src/environments/environment'

@Injectable()
export class DataService {
  private baseUrl = `${apis.baseUrl}/admin`
  private data = new BehaviorSubject<Array<any>>([{ fetching: true }])
  data$ = this.data.asObservable()

  constructor(public http: HttpClient) { }
  getDetail(params:any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/detail`;
    return this.http.get<any>(url,params);
  } 
   getList(): Observable<any> {
    const url = `${this.baseUrl}/testimonial/list`;
    return this.http.get<any>(url);
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/add`;
    return this.http.post<any>(url, params);
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/testimonial/update`;
    return this.http.post<any>(url, params);
  }

  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/testimonial/download/image/${id}`
  }

}

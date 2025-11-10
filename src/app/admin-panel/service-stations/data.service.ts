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

  getList(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/list`
    return this.http.get<any>(url, { params })
  }

  activate(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/activate`
    return this.http.post<any>(url, params)
  }

  deactivate(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/deactivate`
    return this.http.post<any>(url, params)
  }

  delete(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/delete`
    return this.http.post<any>(url, params)
  }

  add(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/add`
    return this.http.post<any>(url, params)
  }

  update(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/update`
    return this.http.post<any>(url, params)
  }

  detail(params: any): Observable<any> {
    const url = `${this.baseUrl}/service-station/detail`
    return this.http.get<any>(url, params)
  }

  downloadLogo(id?: number, time?: any) {
    id = id ? id : -1
    return `${apis.baseUrl}/public/service-station/download/logo/${id}`
  }

}

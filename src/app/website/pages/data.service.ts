
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'
import { apis } from '../../../environments/environment'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}/public`
    private data = new BehaviorSubject<Array<any>>([{ fetching: true }])
    data$ = this.data.asObservable()

    constructor(public http: HttpClient) {
    }
    getContentList(route: string): Observable<any> {
      const url = `${apis.baseUrl}/public/page/list?route=${route}`

      return this.http.get<any>(url, { })
  }
    getContent(route: string): Observable<any> {
        const url = `${apis.baseUrl}/public/page/detail?route=${route}`

        return this.http.get<any>(url, { })
    }
}

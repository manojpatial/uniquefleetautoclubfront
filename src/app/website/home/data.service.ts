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

    getNews(): Observable<any> {
        const url = `${apis.baseUrl}/public/news/list`
        return this.http.get<any>(url)
    }

    getTestimonial(): Observable<any> {
        const url = `${apis.baseUrl}/public/testimonial/list`
        return this.http.get<any>(url)
    }
    getPinnedNews(): Observable<any> {
        const url = `${apis.baseUrl}/public/news/pinned`
        return this.http.get<any>(url)
    }
    getImages(params: any):any {
        return `${this.baseUrl}/testimonial/download/${params}`
    }
    downloadLogo(id?: number, time?: any) {
        id = id ? id : -1
        return `${apis.baseUrl}/public/testimonial/download/image/${id}`
      }
}
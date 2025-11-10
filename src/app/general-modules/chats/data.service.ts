import { apis } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { Router } from '@angular/router'

@Injectable()
export class DataService {
    private baseUrl = `${apis.baseUrl}/admin`
    constructor(public http: HttpClient, private router: Router) { }

    getUsersList(params: any): Observable<any> {
        const url = `${this.baseUrl}/in-app-sms/users`
        return this.http.get<any>(url, { params })
    }

    getList(params: any): Observable<any> {
        const url = `${this.baseUrl}/chat/list`
        return this.http.get<any>(url)
    }

    loadConversation(params:any): Observable<any> {
        const url = `${this.baseUrl}/chat/messages`
        return this.http.get<any>(url,{params})
    }

    userProfileImageUrl(userId?: number) {
        userId = userId ? userId : -1
        return `${apis.baseUrl}/public/students/image/${userId}`
    }

    sendMessage(body: any) {
        const url = `${this.baseUrl}/chat/send-message `
        return this.http.post<any>(url, body)
    }
    deleteAll(): Observable<any> {
        const url = `${this.baseUrl}/in-app-sms/delete-all-messages`
        return this.http.post<any>(url, null)
    }

    deleteMessage(params: any): Observable<any> {
        const url = `${this.baseUrl}/sms/delete-sms`
        return this.http.post<any>(url, params)
    }

    markAsRead(params: any) {
        const url = `${this.baseUrl}/sms/mark-as-read`
        return this.http.post<any>(url, params)
    }

    getMessagesAdmin(params: any) {
        const url = `${apis.baseUrl}/buyer/chat/message/list`
        return this.http.get(url, {params})
    }
    getMessagesSubAdmin (params: any) {
        const url = `${apis.baseUrl}/seller/chat/message/list`
        return this.http.get(url, {params})
    }
    getMessagesStudent (params: any) {
        const url = `${apis.baseUrl}/representative/chat/message/list`
        return this.http.get(url, {params})
    }
}

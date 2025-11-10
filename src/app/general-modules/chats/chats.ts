import { findIndex } from 'rxjs/operators'
// import { SmsLog } from './../../models/sms-log'
// import { Student } from './../../models/student'
import {
    Component,
    ElementRef,
    Input,
    OnDestroy,
    OnInit,
    TemplateRef,
    ViewChild
} from '@angular/core'
import { DataService } from './data.service'
import { Pagination, Resp } from 'src/app/interfaces/response'
import { IAlertService } from 'src/app/libs/ialert/ialerts.service'
import { ActivatedRoute, Router, Params } from '@angular/router'
import { FormBuilder } from '@angular/forms'
import { UIHelpers } from 'src/app/helpers/ui-helpers'
//import moment from 'moment'
import { interval, Subject } from 'rxjs'
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal'
import { ConstantsService } from 'src/app/services/constants.service'
import { ApiService } from 'src/app/services/api.service'
//for firebase
import { io } from 'socket.io-client'
import { apis } from '../../../environments/environment'
import * as moment from 'moment'
@Component({
    selector: 'chats',
    templateUrl: './chats.component.html',
    styleUrls: ['./chats.component.scss']
})
export class InAppMessagesComponent implements OnInit, OnDestroy {
    @ViewChild('messagesListTemplate', { static: false })
    messagesListTemplate: ElementRef
    @ViewChild('usersListTemplate', { static: false })
    usersListTemplate: ElementRef
    selectedId: number
    selectedIndex: number
    dataStatus = 'fetching'
    keyword$: Subject<string> = new Subject<string>()
    arrayCount: any = []
    userMessages: Array<any> = []
    messageUserList: Array<any> = []
    usersList: Array<any> = []
    spinnerSVG = '/assets/images/rolling.svg'
    searchString: any = '';
    selectedUserIndex = -1
    modalRef: BsModalRef
    //moment = moment
    toId: number
    fromId: number
    toUser: any
    firstName: string = ''
    lastName: string = ''
    userType: string = ''
    filters = {
        accountStatus: 'Approved',
        status: 'Active'
    }
    waiting = {
        search: false,
        sendMessage: false,
        userStatus: Array<any>()
    }
    breadCrum = [
        {
            link: '/admin/messages',
            value: 'Messages'
        }
    ]
    newMessage = {
        chatId: -1,
        message: ''
    }
    saveLoading: boolean = false
    searchKeyword = ''
    searchKeyword$: Subject<string> = new Subject<string>()
    searchKeywordSub: any
    intervalRef: any = null
    userId: string
    numericId: number
    //for firebase
    socket: any = ''
    SOCKET_ENDPOINT: any = `https://python-api.unitedcheerleading.com` //localhost:3014
    //SOCKET_ENDPOINT: any = `localhost:3014` //localhost:3014
    selectedChat: any = ''
    constructor(
        public ds: DataService,
        private fb: FormBuilder,
        public ui: UIHelpers,
        public cs: ConstantsService,
        private alert: IAlertService,
        public router: Router,
        private route: ActivatedRoute,
        private ms: BsModalService,
        public api: ApiService
    ) {
        // Code Here }
    }
    ngOnDestroy(): void {
        clearInterval(this.intervalRef)
    }
    ngOnInit() {
        this.search()
        this.setupSocketConnection()
        this.scrollToBottom()
        if (this.route.snapshot.queryParamMap.has('id')) {
           /* this.socket.emit('leaveChat', { toId: this.toId, fromId: this.fromId })
            this.selectedChat = this.route.snapshot.queryParamMap.get('id')
            this.chatStart()*/
        }
        this.socket.on('newMessage', (message: any) => {
            console.log(message)
        })

        this.userId = this.route.snapshot.queryParamMap.get('userId') as string
        this.numericId = +this.userId
    }
    searchKeywordChange(value: string) {
        this.searchKeyword$.next(value)
    }
    getTiming(d: any) {
        return moment(d).format('MMMM Do YYYY, h:mm a')
    }
    getTime(d: any) {
        if (d == null) {
            return ''
        } else {
            return d
           // return moment(d).format('h:mm a')
        }
    }
    search(): void {
        this.waiting.search = true
        const params = {
            page: 1,
            keyword: this.searchString,
          };
        this.ds.getList(params).subscribe((resp)=>{
            if (resp.success === true) {
                this.usersList = resp?.data || []
                this.dataStatus = 'done'

                if (this.numericId !== 0) {
                    this.loadUserMessages(this.numericId)
                }
            }
        })
       /* this.ds.getUsersList(this.filters).subscribe((resp: Resp<any>) => {
            this.waiting.search = false
            if (resp.success === true) {
                this.usersList = resp?.data || []
                this.dataStatus = 'done'

                if (this.numericId !== 0) {
                    this.loadUserMessages(this.numericId)
                }
            }
        })*/
    }
    currentUser(id: number){
        if(this.usersList[id].fromUserId != this.api.user.id){
          this.firstName = this.usersList[id].from_user.firstName
          this.lastName = this.usersList[id].from_user.lastName
          this.userType = this.usersList[id].from_user.userType
        }
        else if(this.usersList[id].toUserId != this.api.user.id){
          this.firstName = this.usersList[id].to_user.firstName
          this.lastName = this.usersList[id].to_user.lastName
          this.userType = this.usersList[id].to_user.userType
        }
      }

    getUserIndex(userId: number) {
        console.log('userId', userId)
        let index = this.usersList.findIndex((user: any) => {
            return user.id === userId
        })
        return index
    }
    loadUserMessages(userId: number) {
        setTimeout(() => {
            this.messagesListTemplate.nativeElement.scrollTop =
                this.messagesListTemplate.nativeElement.scrollHeight
        }, 500)
        this.fromId = this.api.user.id
        if (this.toId != userId) {
            this.socket.emit('leaveChat', { toId: this.toId, fromId: this.fromId })
            this.toId = userId
        }
        this.socket.emit('joinChat', { toId: this.toId, fromId: this.fromId })
        this.selectedUserIndex = this.getUserIndex(userId)

        const params = {
            chatId: userId
        }
        this.ds.loadConversation(params).subscribe((resp: Resp<any>) => {
            this.waiting.search = false
            if (resp.success === true) {
                this.userMessages = resp?.data || []
                this.dataStatus = 'done'
            }
        })
    }
    getCount(id: any) {
        let unread = 0
        const index = this.arrayCount.findIndex((student: any) => {
            return student.userId === id
        })
        if (index > -1) {
            unread = this.arrayCount[index].unread
        }
        return unread
    }
    sendMessage() {
        console.log('send - message');
        this.newMessage.chatId = this.usersList[this.selectedUserIndex].id;
        if (this.newMessage.message.length === 0 || this.newMessage.message === '') {
            this.alert.error('Message body is required')
            return
        }
        let index = this.getUserIndex(this.toId)
        this.toUser = this.usersList[index]
        this.waiting.sendMessage = true
        this.socket.emit('sendMessage', {
            fromId: this.api.user.id,
            toId: this.toId,
            message: this.newMessage.message,
            fcmToken: this.toUser.fcmToken
        })
        this.ds.sendMessage(this.newMessage).subscribe((resp)=>{
            this.waiting.sendMessage = false
            if(resp.success === true){
                this.ds.loadConversation({chatId: resp.data.chatId}).subscribe((resp: Resp<any>) => {
                    this.waiting.search = false
                    if (resp.success === true) {
                        this.userMessages = resp?.data || []
                        this.dataStatus = 'done'
                    }
                })
            }
        })
        setTimeout(() => {
            this.messagesListTemplate.nativeElement.scrollTop =
                this.messagesListTemplate.nativeElement.scrollHeight
            this.usersListTemplate.nativeElement.scrollTop = 0
            this.newMessage.message = ''
            this.waiting.sendMessage = false
        }, 500)
    }
    confirmMessageDeleteModal(template: TemplateRef<any>, index: any) {
        this.selectedIndex = index
        this.selectedId = this.userMessages[index].id
        this.modalRef = this.ms.show(template, {
            class: 'modal-sm modal-dialog-centered back-office-panel'
        })
    }
    deleteMessage() {
        this.saveLoading = true
        this.ds.deleteMessage({ ids: [this.selectedId] }).subscribe((resp: Resp<any>) => {
            this.saveLoading = false
            if (resp.success === true) {
                this.userMessages.splice(this.selectedIndex, 1)
                if (this.userMessages.length === 0) {
                    this.messageUserList[this.selectedUserIndex].studentcontacts = []
                }
                this.alert.success('Message Deleted')
                this.modalRef.hide()
                this.search()
            } else {
                this.alert.error(resp?.message || '')
                this.saveLoading = false
            }
        })
    }
    confirmDelModal(template: TemplateRef<any>) {
        this.modalRef = this.ms.show(template, {
            class: 'modal-sm modal-dialog-centered back-office-panel'
        })
    }
    delete() {
        this.saveLoading = true
        this.ds.deleteAll().subscribe((resp: Resp<any>) => {
            if (resp.success === true) {
                this.alert.success('All Messages Deleted')
                this.saveLoading = false
                this.modalRef.hide()
                this.userMessages = []
                this.search()
            } else {
                this.alert.error(resp?.message || '')
                this.saveLoading = false
            }
        })
    }
    // ngAfterViewChecked() {
    //     this.scrollToBottom()
    // }
    scrollToBottom(): void {
        try {
            this.messagesListTemplate.nativeElement.scrollTop =
                this.messagesListTemplate.nativeElement.scrollHeight
        } catch (err) { }
    }
    setupSocketConnection() {
        this.socket = io(this.SOCKET_ENDPOINT)
        this.socket.on('newMessage', (message: any) => {
            console.log('new message---received--', message);
            this.userMessages.push(message)

            if (this.api.user.id != message.fromId) {
                let index = this.usersList.findIndex(u => u.id == message.fromId)

                if (index != -1) {
                    let user = this.usersList[index]
                    this.usersList.splice(index, 1)
                    user.createdAt = message.createdAt
                    user.lastMessage = message.message

                    this.usersList.unshift(user)

                    if (this.api.user.id == message.fromId) {
                        this.selectedUserIndex = this.getUserIndex(message.toId)
                    }

                }
            } else {

                let index = this.usersList.findIndex(u => u.id == message.toId)

                if (index != -1) {
                    let user = this.usersList[index]
                    this.usersList.splice(index, 1)
                    user.createdAt = message.createdAt
                    user.lastMessage = message.message

                    this.usersList.unshift(user)

                    if (this.api.user.id == message.fromId) {
                        this.selectedUserIndex = this.getUserIndex(message.toId)
                    }
                }

            }
            // this.scrollToBottom()
        })
    }

    checkLength(str: any) {
        if (str.length > 8) {
            let s = str.slice(0, 5)
            s = s + '...'
            return s
        } else {
            return str
        }

    }
    chatStart() {
        setTimeout(() => {
            this.messagesListTemplate.nativeElement.scrollTop =
                this.messagesListTemplate.nativeElement.scrollHeight
        }, 500)
        const params = { chatId: this.selectedChat }
        if (this.api.user.userType === ConstantsService.ADMIN) {
            this.ds.getMessagesAdmin(params).subscribe((resp: any) => {
                if (resp.success) {
                    this.userMessages = resp.data
                }
            })
        }
        /*if (this.api.user.userType === ConstantsService.SUBADMIN) {
            this.ds.getMessagesSubAdmin(params).subscribe((resp: any) => {
                if (resp.success) {
                    this.userMessages = resp.data
                }
            })
        } else if (this.api.user.userType === ConstantsService.STUDENT) {
            this.ds.getMessagesStudent(params).subscribe((resp: any) => {
                if (resp.success) {
                    this.userMessages = resp.data
                }
            })
        }*/
        this.socket.emit('joinChat', {
            chatId: this.selectedChat
        })
    }
    changeChat(id: any) {
        setTimeout(() => {
            this.messagesListTemplate.nativeElement.scrollTop =
                this.messagesListTemplate.nativeElement.scrollHeight
        }, 500)
        if (id !== this.selectedChat) {
            this.userMessages = []
            const params: any = {
                chatId: id
            }
            if (this.api.user.userType === ConstantsService.ADMIN) {
                this.ds.getMessagesAdmin(params).subscribe((resp: any) => {
                    if (resp.success) {
                        this.userMessages = resp.data
                    }
                })
            }
          /*  if (this.api.user.userType === ConstantsService.SUBADMIN) {
                this.ds.getMessagesSubAdmin(params).subscribe((resp: any) => {
                    if (resp.success) {
                        this.userMessages = resp.data
                    }
                })
            } else if (this.api.user.userType === ConstantsService.STUDENT) {
                this.ds.getMessagesStudent(params).subscribe((resp: any) => {
                    if (resp.success) {
                        this.userMessages = resp.data
                    }
                })
            }*/
            this.socket.emit('leaveChat', { chatId: this.selectedChat })
            this.selectedChat = id
            this.socket.emit('joinChat', {
                chatId: this.selectedChat
            })
        }
    }
}

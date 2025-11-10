import { IAlertService } from 'src/app/libs/ialert/ialerts.service'
import { ApiService } from '../../services/api.service'
import { Component, OnInit } from '@angular/core'
import { Router, ActivatedRoute } from '@angular/router'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { UIHelpers } from 'src/app/helpers/ui-helpers'
import { Login } from 'src/app/models/login'

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
    inprogress: boolean = false
    loginForm: FormGroup

    constructor(
        private api: ApiService,
        private router: Router,
        private fb: FormBuilder,
        public ui: UIHelpers,
        public alert: IAlertService,
        private route: ActivatedRoute,
    ) {
    }
    ngOnInit() {
        this.loginForm = this.fb.group({
            email: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.email]),
            password: new FormControl(null, [Validators.required])
        })
    }

    get g() {
        return this.loginForm.controls
    }

    login() {
        this.inprogress = true
        if (this.loginForm.status === 'INVALID') {
            this.alert.error('Please fill-in valid data in all fields & try again.')
            this.inprogress = false
            return
        }

        this.api.login(this.loginForm.value).subscribe((resp: Login) => {
            this.inprogress = false
            console.log(resp)
            if (resp.success) {
                this.alert.success('Login successfully!!')
                this.api.doUserRedirects(resp, this.router)
            }
            else {
                this.alert.error(resp.errors.general)
            }
        })
    }
}

import { Resp } from './../../interfaces/response';
import { Component, OnInit } from '@angular/core'
import { ApiService } from 'src/app/services/api.service'
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms'
import { UIHelpers } from 'src/app/helpers/ui-helpers'
import { IAlertService } from 'src/app/libs/ialert/ialerts.service'
import { ActivatedRoute, Params, Router } from '@angular/router'

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {
  resetPasswordForm: FormGroup
  inprogress: boolean = false
  code: any
  codeStatus: any
  lang: any
  constructor(
    public api: ApiService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private alert: IAlertService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.resetPasswordForm = this.fb.group({
      code: new FormControl(null),
      new_password: new FormControl('', [Validators.required]),
      new_password_confirmation: new FormControl('', [Validators.required])
    })
    this.code = this.route.snapshot.paramMap.get('code')
  }

  get g() {
    return this.resetPasswordForm.controls
  }

  ngOnInit() {
    const params = {
      code: this.code
    }
    this.api.verifyResetCode(params).subscribe((resp: any) => {
      if (resp.success === false) {
        this.codeStatus = 'expire'
        return
      }
      this.codeStatus = 'valid'
      this.resetPasswordForm.controls.code.setValue(this.code)
    })
  }

  proceedResetPassword(form: any) {
    this.inprogress = true
    if (this.resetPasswordForm.status === 'INVALID') {
      this.alert.error('Please fill-in valid data in all fields & try again.')
      this.inprogress = false
      return
    }

    if (this.g.new_password.value !== this.g.new_password_confirmation.value) {
      this.alert.error('Password and confirm password are not matched.')
      this.inprogress = false
      return
    }

    this.api.resetPass(this.resetPasswordForm.value).subscribe((resp: any) => {
      this.inprogress = false
      if (resp.success === false) {
        this.alert.error(resp.errors.general)
        this.inprogress = false
        return
      }
      this.inprogress = false
      this.alert.success('Your password is reset successfully!')
      localStorage.setItem('token', resp.data.token)
      localStorage.setItem('user', JSON.stringify(resp.data))
      form.resetForm()
      this.api.user = resp.data
      this.api.userLoggedInSource.next(true)
      this.api.doUserRedirects(resp, this.router)
    })
  }

  resendCode() {
    this.inprogress = true
    this.api.resendResetCode({ code: this.code }).subscribe((resp: Resp) => {
      if (resp.success) {
        this.alert.success('Code sent successfully')
        this.router.navigate(['/home'])
      }
      else {
        this.alert.error(resp.errors.general)
      }
    })
  }
}

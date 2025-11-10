import { ApiService } from 'src/app/services/api.service'
import { Component, OnInit } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { IAlertService } from 'src/app/libs/ialert/ialerts.service'

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.css']
})
export class VerifyEmailComponent implements OnInit {
  code: any
  codeStatus = 'inProgress'
  codeResend: boolean = false
  constructor(
    public api: ApiService,
    private route: ActivatedRoute,
    private router: Router,
    private alert: IAlertService
  ) {
    this.code = this.route.snapshot.paramMap.get('code')
  }

  ngOnInit() {
    this.api.checkVerificationCode({ code: this.code }).subscribe((resp: any) => {
      if (resp.success === false) {
        this.codeStatus = 'expire'
        return
      }
      this.codeStatus = 'valid'
      localStorage.setItem('token', resp.data.token)
      localStorage.setItem('user', JSON.stringify(resp.data))
      this.api.user = resp.data
      this.api.userLoggedInSource.next(true)
      let cartItemJSON = localStorage.getItem("cartItem");
      if (cartItemJSON !== null) {
        var cartItem = JSON.parse(cartItemJSON);
        const params = {
          productId: cartItem.id,
          quantity: 1
        }
        let check = false


      }

      this.api.doUserRedirects(resp, this.router)
    })
  }

  resendCode() {
    this.codeResend = true
    this.api.resendVerificationCode({ code: this.code }).subscribe((resp: any) => {
      this.codeResend = false
      if (resp.success) {
        this.codeStatus = 'resent'
        return
      }
      this.codeStatus = 'invalidCode'
    })
  }

}

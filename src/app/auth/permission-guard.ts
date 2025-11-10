import { Observable } from 'rxjs'
import { ApiService } from '../services/api.service'
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, ActivatedRoute } from '@angular/router'
import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root'
})
export class PermissionsGuard implements CanActivate {

  constructor(
    private api: ApiService,
    private router: Router) {
  }

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | boolean {
    const routeExceptions = ['not-authorized', 'change-password']
    const reqPermissions = next.data?.['permissions']
    if (routeExceptions.indexOf(state.url.split('/').pop() as string) > -1) {
      return true
    }
    if (this.api.checkPermissions(reqPermissions)) {
      return true
    }
    this.router.navigateByUrl('/admin/not-authorized')
    return false
  }
}

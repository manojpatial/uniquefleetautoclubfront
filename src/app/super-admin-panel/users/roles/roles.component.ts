import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { DataService } from '../data.service';
import { Resp } from 'src/app/interfaces/response';

interface Role {
  id: number;
  name: string;
}
@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
})
export class RolesComponent implements OnInit {
  userId = -1;
  user_ID = '';
  user_Name = '';
  userDetails: any = [];
  rolesList: any = [];
  selectedRoles: any = [];
  searchString: any;
  // dataForm: FormGroup
  searchSelectedString: any;
  lang: any;
  dataStatus = false;
  loginLoading = false;
  dataToSend: any = {
    user_id: -1,
    roleIds: [],
  };
  constructor(
    private ds: DataService,
    private fb: FormBuilder,
    public ui: UIHelpers,
    private alert: IAlertService,
    private route: ActivatedRoute,
    public router: Router,
    public api: ApiService
  ) {
    this.lang = this.api.translate('User.users.roles');
    this.lang.subscribe((d: any) => {
      this.lang = d;
    });

    this.ds.step = 'roles';

    this.route.queryParams.subscribe((params) => {
      if (params?.['id']) {
        this.userId = params?.['id'];
        this.dataToSend.user_id = +this.userId;
      }
    });
    this.ds.getRolesList().subscribe((res: Resp) => {
      if (res.success === true) {
        this.rolesList = res.data;
        this.dataStatus = true;

        this.ds.getUser({ id: this.userId }).subscribe((resp: Resp) => {
          if (resp.success === true) {
            this.userDetails = resp.data;
            this.user_ID = this.userDetails.id;
            this.user_Name = this.userDetails.firstName;
            //patch permissions to api,s variable
            if (this.userDetails) {
              this.userDetails.userroles.forEach((element: any) => {
                this.dataToSend.roleIds.push(element?.role_id);
                this.selectRoles(element.role);
              });
            }
            this.dataStatus = true;
          }
        });
      }
    });
  }

  selectRoles(roles: Role) {
    const index = this.rolesList.findIndex((p: any) => {
      return p.id == roles.id;
    });

    // add to selected
    this.selectedRoles.push(this.rolesList[index]);
    // remove from all
    this.rolesList.splice(index, 1);
    // add to dataToSend
    if (!this.dataToSend.roleIds.includes(roles.id)) {
      this.dataToSend.roleIds.push(roles.id);
    }
  }

  unselectRoles(roles: Role) {
    const index = this.selectedRoles.findIndex((p: any) => {
      return p.id === roles.id;
    });
    // add to all
    this.rolesList.push(this.selectedRoles[index]);
    // remove from selected
    this.selectedRoles.splice(index, 1);
    // remove from dataToSend
    const i = this.dataToSend.roleIds.indexOf(roles.id);
    this.dataToSend.roleIds.splice(i, 1);
  }
  checkIfRoleExist(data: any) {
    const index = this.userDetails.user_roles.findIndex(
      (d: any) => d.role_id == data.id
    );
    if (index > -1) {
      return true;
    } else {
      return false;
    }
  }
  addRemoveIds(id: any) {
    const index = this.dataToSend.roleIds.findIndex((d: any) => d == +id);
    if (index > -1) {
      this.dataToSend.roleIds.splice(index, 1);
    } else {
      this.dataToSend.roleIds.push(+id);
    }
  }
  assignRoles() {
    this.loginLoading = true;
    this.ds.assignRoles(this.dataToSend).subscribe((resp: Resp) => {
      this.loginLoading = false;
      if (resp.success == true) {
        this.alert.success('Roles assigned successfully!');
        this.router.navigate(['/superadmin/users/permissions'], {
          queryParams: { id: this.userId },
          replaceUrl: true,
        });
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }
  ngOnInit() {}
  // save(data: any, form: any) {
  // }
}

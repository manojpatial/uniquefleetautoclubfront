import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { DataService } from '../data.service';
import { Resp } from 'src/app/interfaces/response';

@Component({
  selector: 'app-permissions',
  templateUrl: './permissions.component.html',
  styleUrls: ['./permissions.component.css'],
})
export class PermissionsComponent implements OnInit {
  userId = -1;
  userDetails: any;
  dataForm: FormGroup;
  user_ID = '';
  user_Name = '';
  permissionsList: any = [];
  selectedPermissions: any = [];
  rolesList = [];
  dataStatus = false;
  loginLoading = false;
  searchString: any = '';
  searchSelectedString: any = '';
  lang: any;
  dataToSend: any = {
    user_id: -1,
    permissionIds: [],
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
    this.lang = this.api.translate('User.users.permissions');
    this.lang.subscribe((d: any) => {
      this.lang = d;
    });

    this.ds.step = 'permissions';
    this.route.queryParams.subscribe((params) => {
      if (params?.['id']) {
        this.userId = params?.['id'];
        this.dataToSend.user_id = +this.userId;
      }
    });

    this.ds.getPermissionsList().subscribe((resp: Resp) => {
      if (resp.success === true) {
        this.permissionsList = resp.data;
        this.ds.getUser({ id: this.userId }).subscribe((resp: Resp) => {
          if (resp.success === true) {
            this.dataStatus = true;
            this.userDetails = resp.data;
            this.user_ID = this.userDetails.id;
            this.user_Name = this.userDetails.firstName;
            this.userDetails.userpermissions.forEach((element: any) => {
              this.dataToSend.permissionIds.push(element.permission_id);
              this.selectPermission(element.permission);
            });
          }
        });
      }
    });
  }

  ngOnInit() { }

  selectPermission(permission: any) {
    const index = this.permissionsList.findIndex((p: any) => {
      return p.id === permission.id;
    });
    // add to selected
    this.selectedPermissions.push(this.permissionsList[index]);
    // remove from all
    this.permissionsList.splice(index, 1);
    // add to dataToSend
    if (!this.dataToSend.permissionIds.includes(permission.id)) {
      this.dataToSend.permissionIds.push(permission.id);
    }
  }

  unselectPermission(permission: any) {
    const index = this.selectedPermissions.findIndex((p: any) => {
      return p.id === permission.id;
    });
    // add to all
    this.permissionsList.push(this.selectedPermissions[index]);
    // remove from selected
    this.selectedPermissions.splice(index, 1);
    // remove from dataToSend
    const i = this.dataToSend.permissionIds.indexOf(permission.id);
    this.dataToSend.permissionIds.splice(i, 1);
  }

  assignPermissions() {
    this.loginLoading = true;
    this.ds.assignPermissions(this.dataToSend).subscribe((resp: Resp) => {
      this.loginLoading = false;
      if (resp.success === true) {
        this.alert.success('Permissions assigned successfully!!');
        this.router.navigate(['/superadmin/users/list']);
      } else {
        this.alert.error(resp.errors.general);
      }
    });
  }

  selectAll() {
    if (this.selectedPermissions.length > 0) {
      this.selectedPermissions.forEach((element, i) => {
        this.permissionsList.push(element);
      });
      this.selectedPermissions = [];
      this.selectedPermissions = [...this.permissionsList];
      this.permissionsList = [];
    } else {
      this.selectedPermissions = [...this.permissionsList];
      this.permissionsList = [];
    }

    this.dataToSend.permissionIds = []
    this.selectedPermissions.forEach((e: any) => {
      this.dataToSend.permissionIds.push(e.id)
    })

  }


  removeAll() {
    if (this.selectedPermissions.length > 0) {
      this.selectedPermissions.forEach((element, i) => {
        this.permissionsList.push(element);
      });
      this.selectedPermissions = [];
    }
    this.dataToSend.permissionIds = []
  }

  save(data: any, form: any) { }
}

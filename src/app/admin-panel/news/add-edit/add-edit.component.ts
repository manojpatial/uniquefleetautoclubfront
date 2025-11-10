import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { BreadCrum } from 'src/app/interfaces/breadCrum';
import { Pagination, Resp } from 'src/app/interfaces/response';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';
import { ApiService } from 'src/app/services/api.service';
import { ConstantsService } from 'src/app/services/constants.service';
import { DataService } from '../data.service';

@Component({
  selector: 'app-add-edit',
  templateUrl: './add-edit.component.html',
  styleUrls: ['./add-edit.component.css']
})
export class AddEditComponent implements OnInit {
  dataForm: FormGroup;
  dataStatus = 'fetching';
  selectedId: any;
  selectedIndex: number;
  saveLoading: boolean = false;
  title = 'Add News';
  pinned: boolean= false
  dataList:any=[]
  detail:any=[]
   id: any = -1;
   newsList:any = []
   pagination: Pagination<any>;
   waiting: {
     search: boolean;
     save: boolean;
     userStatus: Array<any>;
   };
   breadCrum: Array<BreadCrum> = [
     {
       link: '/admin/news/list',
       value: 'News',
     },
   ];
  constructor(
     public ds: DataService,
     private alert: IAlertService,
     private fb: FormBuilder,
     public ui: UIHelpers,
     private route: ActivatedRoute,
     private router: Router,
     public api: ApiService,
   ) {
    this.id = this.route.snapshot.queryParamMap.get('id');

    if (this.id > -1) {
      this.getDetail();
      this.dataStatus = 'fetching';
      this.title = 'Edit News';
      this.breadCrum.push({
        link: '/admin/news/edit',
        value: 'Edit',
        params: {
          id: this.id,
        },
      });
    } else {
      this.breadCrum.push({
        link: '/admin/news/add',
        value: 'Add',
        params: {
          id: -1,
        },
        
      });
      this.dataStatus = 'done';
    }
     this.waiting = {
       search: false,
       save: false,
       userStatus: [],
     };
   this.dataForm = this.fb.group({
       id: new FormControl(null),
       title: new FormControl('', [
         Validators.required,
         Validators.maxLength(50),
       ]),
       description: new FormControl('', [Validators.required]),
       pinned:  new FormControl(0),
      //  status: new FormControl('Active'),
     });
    }
    ngOnInit(): void {

    }
    getDetail() {
      this.ds.getDetail({ id: this.id }).subscribe((resp: Resp<any>) => {
        this.dataStatus = 'done';
        if (resp.success) {
          this.detail = resp.data;
          this.title = this.detail?.title;
          this.dataForm.patchValue(this.detail);
             this.pinned = this.detail?.pinned === 1;
      this.g['pinned'].setValue(this.pinned ? 1 : 0);
        }
      })
    }
    toggle1() {
      this.pinned = !this.pinned;
      this.g['pinned'].setValue(this.pinned ? 0 : 1);
    }
    save(f: any) {
      this.saveLoading = true;
  
      if (this.dataForm.status === 'INVALID') {
        this.saveLoading = false;
        this.alert.error('Please fill in valid data in all fields and try again.');
        return;
      }
  
      const params = {
        title: this.dataForm.value.title,
        description: this.dataForm.value.description,
        id: this.dataForm.value.id,
        pinned: this.dataForm.value.pinned
      };
  
      let saveUpdate;

      if (this.id > -1) {
        saveUpdate = this.ds.update(params);
      } else {
        saveUpdate = this.ds.add(params);
      }
  
      saveUpdate.subscribe((resp: any) => {
        this.saveLoading = false;
        if (resp.success) {
          if (this.id > -1) {
            this.alert.success('News updated successfully!');
          } else {
            this.alert.success('News added successfully!');
          }
          this.router.navigate(['admin/news/list']);
        } else {
          this.alert.error(resp.errors?.general);
        }
      });
    }
  
    get g() {
      return this.dataForm.controls; 
    }
    cancel() {
      this.router.navigate(['admin/news/list']);
    }

   }
 
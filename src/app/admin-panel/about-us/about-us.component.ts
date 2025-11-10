  import { IAlertService } from '../../libs/ialert/ialerts.service'
  import { ApiService } from '../../services/api.service'
  import { Component, OnInit } from '@angular/core'
  import { ConstantsService } from 'src/app/services/constants.service'
import { DataService } from './data.service'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
  import { NgForm } from '@angular/forms'
import { ActivatedRoute, Route, Router } from '@angular/router'
import { Resp } from 'src/app/interfaces/response'
@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent implements OnInit {
      dataForm: FormGroup;
      id: any = -1;
      detail:any =[]
      dataStatus = 'fetching';
    selectedLanguageIndex = 0;
      saveLoading = false
      breadCrum = [
          {
              link: '/admin/about-us',
              value: 'About Us'
          }
      ]
  
      constructor(
          public api: ApiService,
          public ds: DataService,
          private fb: FormBuilder,
          public cs: ConstantsService,
          public alert: IAlertService,
          private route: ActivatedRoute,
          private router: Router,
      ) 
      {
        this.dataForm = this.fb.group({
          id: new FormControl(null),
            content: new FormControl('', [Validators.required]),
            headingOne:new FormControl('', [Validators.required]),
            descriptionOne:new FormControl('', [Validators.required]),
            headingTwo:new FormControl('', [Validators.required]),
            descriptionTwo:new FormControl('', [Validators.required]),
            headingThree:new FormControl('', [Validators.required]),
            descriptionThree:new FormControl('', [Validators.required]),
            headingFour: new FormControl('', [Validators.required]),
            descriptionFour: new FormControl('', [Validators.required]),
          });
      }
     
  
    ngOnInit(): void {
      this.getDetail()
        }
        getDetail() {
          const params={
  
          }
          this.ds.getDetail(params).subscribe((resp: Resp<any>) => {
            this.dataStatus = 'done';
            if (resp.success) {
              this.detail = resp.data;
              this.dataForm.patchValue(this.detail);
              this.id = resp.data.id;
            }
          })
        }
        save(f: any) {
          this.saveLoading = true;
      
          if (this.dataForm.status === 'INVALID') {
            this.saveLoading = false;
            this.alert.error('Please fill in valid data in all fields and try again.');
            return;
          }
      
          const formData = this.api.jsonToFormData(this.dataForm.value);
      
          let saveUpdate;
    
          if (this.id > -1) {
            saveUpdate = this.ds.update(formData);
          } else {
            saveUpdate = this.ds.add(formData);
          }
      
          saveUpdate.subscribe((resp: any) => {
            this.saveLoading = false;
            if (resp.success) {
              if (this.id > -1) {
                this.alert.success('Content updated successfully!');
              } else {
                this.alert.success('content added successfully!');
              }
              this.router.navigate(['admin/about-us']);
            } else {
              this.alert.error(resp.errors?.general);
            }
          });
        }
}
  


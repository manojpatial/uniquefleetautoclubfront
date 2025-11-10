import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LogLevel } from 'codelyzer';
import { UIHelpers } from 'src/app/helpers/ui-helpers';
import { DataService } from './data.service';
import { IAlert } from 'src/app/libs/ialert/ialert';
import { IAlertService } from 'src/app/libs/ialert/ialerts.service';

@Component({
  selector: 'app-customer-support',
  templateUrl: './customer-support.component.html',
  styleUrls: ['./customer-support.component.scss'],
})
export class CustomerSupportComponent implements OnInit {
  formData: FormGroup;
  waiting: {
    search: boolean;
    save: boolean;
    userStatus: Array<any>;
  };

  constructor(
    public ui: UIHelpers,
    public ds: DataService,
    private alert: IAlertService
  ) {
    this.formData = new FormGroup({
      title: new FormControl('', Validators.required),
      message: new FormControl('', Validators.required),
    });
    this.waiting = {
      search: false,
      save: false,
      userStatus: [],
    };
  }

  ngOnInit(): void {}

  get g() {
    return this.formData.controls;
  }

  onSubmit() {
    this.waiting.search = true;
    let data = this.formData.getRawValue();

    this.ds.add(data).subscribe((resp) => {
      if (resp.success == true) {
        this.waiting.search = false;
        this.alert.success('Successfully Submitted');
      } else {
        this.waiting.search = false;
        this.alert.error('Not Submitted');
      }
    });

    this.formData.reset();
  }
}

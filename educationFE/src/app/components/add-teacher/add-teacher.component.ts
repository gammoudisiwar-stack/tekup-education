import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-teacher',
  templateUrl: './add-teacher.component.html',
  styleUrls: ['./add-teacher.component.css']
})
export class AddTeacherComponent implements OnInit {
  teacher: any = {};
  teacherForm: FormGroup;
  constructor() { }

  ngOnInit() {
  }
  addTeacher(){
    console.log("Here Object", this.teacher);
  }
}

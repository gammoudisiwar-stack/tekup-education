import { Component,Input, OnInit } from '@angular/core';
import { Validators } from '@angular/forms';

@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent implements OnInit {
  @Input() courseInput: any;
 
  constructor() { }

  ngOnInit() {
   
  }

}

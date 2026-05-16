import { Component, OnInit } from '@angular/core';
import { teacherService } from '../../service/teacher.service';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent implements OnInit {
  teachersTab: any[] = [];

  constructor(private teacherSvc: teacherService) {}

  ngOnInit() {
    this.teacherSvc.getAllteacheres().subscribe((data: any) => {
      this.teachersTab = data;
    });
  }
}

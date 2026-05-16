import { Component, OnInit } from '@angular/core';
import { CoursService } from '../../service/cours.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  coursesTab: any[] = [];

  constructor(private coursService: CoursService) {}

  ngOnInit() {
    this.coursService.getAllcourses().subscribe((data: any) => {
      this.coursesTab = data;
    });
  }
}

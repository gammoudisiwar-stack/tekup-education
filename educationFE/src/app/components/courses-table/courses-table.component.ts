import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CoursService } from 'src/app/service/cours.service';

@Component({
  selector: 'app-courses-table',
  templateUrl: './courses-table.component.html',
  styleUrls: ['./courses-table.component.css']
})
export class CoursesTableComponent implements OnInit {

 
  coursTab = []
  id:any;
  coursForm:FormGroup;


  constructor(
    private CoursService :CoursService,
     private router:Router
    ) { }

  ngOnInit() {
    this.getAllCourses()
    
  }

  getAllCourses(){
   this.coursTab = JSON.parse(localStorage.getItem("courses") || '[]')
   
  }

  deleteCours(id){
    this.CoursService.addcours(id).subscribe;
  }
  goToDisplay(id){
    this.router.navigate([`cours/${id}`]);
  }
  goToEdit(id){
    this.router.navigate([`coursEdit/${id}`]);
  }
}
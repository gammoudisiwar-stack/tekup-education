import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { teacherService } from 'src/app/service/teacher.service';
@Component({
  selector: 'app-teachers-table',
  templateUrl: './teachers-table.component.html',
  styleUrls: ['./teachers-table.component.css']
})
export class TeachersTableComponent implements OnInit {

 
  teacherTab = []
  id:any;
  teacherForm:FormGroup;


  constructor(
    private teacherService :teacherService,
     private router:Router
    ) { }

  ngOnInit() {
    this.getAllteacheres()
    
  }

  getAllteacheres(){
   this.teacherTab = JSON.parse(localStorage.getItem("teachers") || '[]')
   
  }

  deleteTeachere(id){
    this.teacherService.addteacher(id).subscribe;
  }
  goToDisplay(id){
    this.router.navigate([`teacher/${id}`]);
  }
  goToEdit(id){
    this.router.navigate([`teacherEdit/${id}`]);
  }
}
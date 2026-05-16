import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursService } from 'src/app/service/cours.service';
import { teacherService } from 'src/app/service/teacher.service';


@Component({
  selector: 'app-add-cours',
  templateUrl: './add-cours.component.html',
  styleUrls: ['./add-cours.component.css']
})
export class AddCoursComponent implements OnInit {
  cours: any ={};
  teachers: any=[];
  id :any;
  coursForm : FormGroup; 
  constructor(private coursService: CoursService,
              private activateRoute: ActivatedRoute,
              private teacherServices:teacherService,
             private router : Router) {
                

   }

  ngOnInit() {
    this.teacherServices.getAllteacheres().subscribe((data)=>{this.teachers=data;
      console.log("teachers:", this.teachers);})  
    }

             
    
  // addcours () {
  //   //console.log("Here Object cours", this.cours)
  //   let T = JSON.parse(localStorage.getItem("cours") || "[]")
  //   let coursId = JSON.parse(localStorage.getItem("coursId") || "1")
  //   this.cours.id = coursId
  //   T.push(this.cours)
  //   localStorage.setItem("cours", JSON.stringify(T))
  //   localStorage.setItem("coursId", JSON.stringify(coursId + 1))
  // }
addcours () { 
    console.log("Here Object", this.cours);
    this.coursService.addcours(this.cours).subscribe( data => {console.log("Course Object", data)
                                                                  this.router.navigate(['courses'])});
}

// updateTeacherName() {
//   // const selectedTeacher = this.teachers.find(teacher => teacher.id === this.cours.teacher_id);
  
//   var coursMisAjour =this.coursService.updatecours(teacher => this.teacherServices.getteacherById(this.cours.teacher_id));
// }  
  

  // this.cours.teacher_name = selectedTeacher.name;
  // if (selectedTeacher) {
  //   this.cours.teacher_name = selectedTeacher.name;
  // } else {
  //   this.cours.teacher_name = 'WHAT';
  // }
}




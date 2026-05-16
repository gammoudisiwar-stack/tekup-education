import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddCourseComponent } from './components/add-course/add-course.component';
import { AddTeacherComponent } from './components/add-teacher/add-teacher.component';
import { CoursesComponent } from './components/courses/courses.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { TeachersComponent } from './components/teachers/teachers.component';


const routes: Routes = [
    // http://localhost:4200/
    { path: "", component: HomeComponent},
    // http://localhost:4200/teachers
    { path: "teachers", component: TeachersComponent},
    // http://localhost:4200/teachers
    { path: "courses", component: CoursesComponent},
    // http://localhost:4200/login
    { path: "login", component: LoginComponent},
    // http://localhost:4200/signup
    { path: "signup", component: SignupComponent},
    // http://localhost:4200/addCourse
    { path: "addCourse", component: AddCourseComponent},
    // http://localhost:4200/addTeacher
    { path: "addTeacher", component: AddTeacherComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
